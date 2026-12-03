import { Component, DestroyRef, computed, inject, signal, } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { firstValueFrom } from "rxjs";
import { ButtonModule, SwitchModule } from "@syncfusion/ej2-angular-buttons";
import { DateTimePickerModule } from "@syncfusion/ej2-angular-calendars";
import { GridModule, PageService, SortService, } from "@syncfusion/ej2-angular-grids";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { AuthSessionService, organizationIdFor, } from "../../core/auth/auth-session.service";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { confirmAction } from "../../shared/ui/confirm-action";
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { CrmService, arrayFromApi, objectFromApi } from "./crm.service";
import { CrmOutreachService } from "./crm-outreach.service";
import { normalizeSmsMessage, smsContactName, smsPhone, smsExclusion, smsHasConsent, smsOptedOut, smsSegmentInfo, } from "./sms-campaign.model";
import { organizationTimeZone, smsScheduledUtc, smsDisplayTime, } from "./sms-time";
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-grids";
import * as i5 from "@syncfusion/ej2-angular-inputs";
import * as i6 from "@syncfusion/ej2-angular-popups";
const _c0 = a0 => ["/crm/contacts/edit", a0];
const _c1 = (a0, a1) => ["/crm/contacts", a0, a1];
const _c2 = () => ({ maxlength: "1600", rows: "4" });
const _forTrack0 = ($index, $item) => $item.slug;
function CrmContactTextMessagesComponent_For_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 47);
    i0.ɵɵelement(1, "i", 36);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const section_r1 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("active", section_r1.slug === "text-messages");
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(7, _c1, ctx_r1.contactId(), section_r1.slug));
    i0.ɵɵattribute("aria-current", section_r1.slug === "text-messages" ? "page" : null);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi " + section_r1.icon);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r1.label);
} }
function CrmContactTextMessagesComponent_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 27);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function CrmContactTextMessagesComponent_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 28);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.notice());
} }
function CrmContactTextMessagesComponent_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 29);
    i0.ɵɵtext(1, "Loading contact and text messages\u2026");
    i0.ɵɵelementEnd();
} }
function CrmContactTextMessagesComponent_Conditional_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.exclusion());
} }
function CrmContactTextMessagesComponent_ng_template_71_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵtextInterpolate(ctx_r1.displayTime(row_r3.messageDate, ctx_r1.timeZone()));
} }
function CrmContactTextMessagesComponent_ng_template_79_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 50);
    i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_ng_template_79_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const row_r5 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancel(row_r5)); });
    i0.ɵɵelement(1, "i", 51);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function CrmContactTextMessagesComponent_ng_template_79_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 48);
    i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_ng_template_79_Template_button_click_0_listener() { const row_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.showDetails(row_r5)); });
    i0.ɵɵtext(1, " View ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, CrmContactTextMessagesComponent_ng_template_79_Conditional_2_Template, 2, 1, "button", 49);
} if (rf & 2) {
    const row_r5 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(row_r5.status === "scheduled" ? 2 : -1);
} }
function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 53);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 62);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-datetimepicker", 63);
    i0.ɵɵtwoWayListener("ngModelChange", function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Conditional_12_Template_ejs_datetimepicker_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.scheduledAt, $event) || (ctx_r1.scheduledAt = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Delivery date/time (", ctx_r1.timeZone() || "organization time zone unavailable", ")");
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.scheduledAt);
    i0.ɵɵproperty("enabled", !ctx_r1.busy() && !!ctx_r1.timeZone());
    i0.ɵɵcontrol();
} }
function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Conditional_0_Template, 2, 1, "p", 53);
    i0.ɵɵelementStart(1, "label", 54);
    i0.ɵɵtext(2, "To Mobile Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 55);
    i0.ɵɵelementStart(4, "label", 56);
    i0.ɵɵtext(5, "Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 57);
    i0.ɵɵtwoWayListener("ngModelChange", function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Template_ejs_textbox_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.body, $event) || (ctx_r1.body = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label", 58);
    i0.ɵɵtext(10, "Schedule for later");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "ejs-switch", 59);
    i0.ɵɵtwoWayListener("ngModelChange", function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Template_ejs_switch_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.schedule, $event) || (ctx_r1.schedule = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(12, CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Conditional_12_Template, 3, 3);
    i0.ɵɵelementStart(13, "div", 60)(14, "button", 61);
    i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.composer.set(false)); });
    i0.ɵɵtext(15, " Cancel ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 31);
    i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.send()); });
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r1.error() ? 0 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r1.phone())("enabled", false);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.body);
    i0.ɵɵproperty("multiline", true)("enabled", !ctx_r1.busy())("htmlAttributes", i0.ɵɵpureFunction0(14, _c2));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.segmentInfo(ctx_r1.body));
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.schedule);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.schedule ? 12 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || ctx_r1.schedule && !ctx_r1.timeZone());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.schedule ? "Schedule SMS" : "Send Now", " ");
} }
function CrmContactTextMessagesComponent_Conditional_81_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 52);
    i0.ɵɵlistener("close", function CrmContactTextMessagesComponent_Conditional_81_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.composer.set(false)); });
    i0.ɵɵtemplate(1, CrmContactTextMessagesComponent_Conditional_81_ng_template_1_Template, 18, 15, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("header", "Send SMS to " + ctx_r1.name())("visible", true)("isModal", true)("showCloseIcon", !ctx_r1.busy())("closeOnEscape", !ctx_r1.busy());
} }
function CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 29);
    i0.ɵɵtext(1, "Loading delivery details\u2026");
    i0.ɵɵelementEnd();
} }
function CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 53);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 53);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r12 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", message_r12["error_code"], " ", message_r12["error_message"] || "Delivery failed", " ");
} }
function CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Conditional_0_Template, 2, 0, "p", 29);
    i0.ɵɵconditionalCreate(1, CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Conditional_1_Template, 2, 1, "p", 53);
    i0.ɵɵelementStart(2, "p")(3, "strong");
    i0.ɵɵtext(4, "To:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p")(7, "strong");
    i0.ɵɵtext(8, "Status:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "p")(11, "strong");
    i0.ɵɵtext(12, "Date:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "p", 65);
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "p")(17, "strong");
    i0.ɵɵtext(18, "Delivery:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(20, CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Conditional_20_Template, 2, 2, "p", 53);
    i0.ɵɵelementStart(21, "p")(22, "strong");
    i0.ɵɵtext(23, "Provider:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "button", 66);
    i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Template_button_click_25_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.detail.set(null)); });
    i0.ɵɵtext(26, " Close ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r12 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r1.detailLoading() ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.error() ? 1 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", message_r12["to_phone_number"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", message_r12["status"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.displayTime(message_r12["messageDate"], ctx_r1.timeZone()), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(message_r12["body"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2(" ", message_r12["delivered"], " delivered / ", message_r12["failed"], " failed ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(message_r12["error_code"] || message_r12["error_message"] || message_r12["status"] === "failed" ? 20 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", message_r12["provider"] || "\u2014");
} }
function CrmContactTextMessagesComponent_Conditional_82_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 64);
    i0.ɵɵlistener("close", function CrmContactTextMessagesComponent_Conditional_82_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r10); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.detail.set(null)); });
    i0.ɵɵtemplate(1, CrmContactTextMessagesComponent_Conditional_82_ng_template_1_Template, 27, 10, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true);
} }
export class CrmContactTextMessagesComponent {
    sessions = inject(AuthSessionService);
    route = inject(ActivatedRoute);
    destroyRef = inject(DestroyRef);
    crm = inject(CrmService);
    outreach = inject(CrmOutreachService);
    organizationId = "";
    loadVersion = 0;
    contactId = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contactId" }] : /* istanbul ignore next */ []));
    contact = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contact" }] : /* istanbul ignore next */ []));
    messages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "messages" }] : /* istanbul ignore next */ []));
    search = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    rows = computed(() => this.messages().filter((message) => `${message["body"]} ${message["status"]} ${message["to_phone_number"]}`
        .toLowerCase()
        .includes(this.search().trim().toLowerCase())), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notice = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notice" }] : /* istanbul ignore next */ []));
    timeZone = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "timeZone" }] : /* istanbul ignore next */ []));
    composer = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "composer" }] : /* istanbul ignore next */ []));
    detail = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detail" }] : /* istanbul ignore next */ []));
    detailLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailLoading" }] : /* istanbul ignore next */ []));
    name = computed(() => smsContactName(this.contact()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "name" }] : /* istanbul ignore next */ []));
    phone = computed(() => smsPhone(this.contact()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "phone" }] : /* istanbul ignore next */ []));
    exclusion = computed(() => smsExclusion(this.contact()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "exclusion" }] : /* istanbul ignore next */ []));
    consentStatus = computed(() => smsOptedOut(this.contact())
        ? "Opted-Out (Excluded)"
        : smsHasConsent(this.contact())
            ? "Opted-In (Eligible)"
            : "Consent Required", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "consentStatus" }] : /* istanbul ignore next */ []));
    hasConsent = computed(() => smsHasConsent(this.contact()) && !smsOptedOut(this.contact()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "hasConsent" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
    dateSort = {
        columns: [{ field: "messageDate", direction: "Descending" }],
    };
    compareGridDates = compareGridDates;
    segmentInfo = smsSegmentInfo;
    displayTime = smsDisplayTime;
    sections = [
        { slug: "contact-groups", label: "Contact Groups", icon: "bi-people" },
        { slug: "contact-notes", label: "Contact Notes", icon: "bi-journal-text" },
        { slug: "contact-pledges", label: "Contact Pledges", icon: "bi-heart" },
        {
            slug: "contact-documents",
            label: "Contact Documents",
            icon: "bi-file-earmark",
        },
        {
            slug: "text-messages",
            label: "Text Messages",
            icon: "bi-chat-dots-fill",
        },
    ];
    body = "";
    schedule = false;
    scheduledAt = null;
    ngOnInit() {
        this.organizationId = organizationIdFor(this.sessions.session());
        this.route.paramMap
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((params) => {
            this.contactId.set(params.get("contact_id") || "");
            this.composer.set(false);
            this.detail.set(null);
            void this.load();
        });
        if (this.organizationId) {
            this.outreach
                .getOrganizationProfile(this.organizationId)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe({
                next: (profile) => this.timeZone.set(organizationTimeZone(profile)),
                error: () => this.timeZone.set(null),
            });
        }
    }
    assertContext(contactId = this.contactId()) {
        if (!this.organizationId ||
            this.organizationId !== organizationIdFor(this.sessions.session()) ||
            !contactId ||
            contactId !== this.contactId()) {
            throw new Error("Organization or contact context changed. Reopen this page.");
        }
    }
    showError(error) {
        const response = error;
        this.error.set(response?.error?.message ||
            response?.message ||
            "Unable to complete this operation. Please retry.");
    }
    async load() {
        const version = ++this.loadVersion;
        const contactId = this.contactId();
        this.loading.set(true);
        this.error.set("");
        this.contact.set({});
        this.messages.set([]);
        try {
            this.assertContext(contactId);
            const [contact, history] = await Promise.all([
                firstValueFrom(this.crm.getContact(this.organizationId, contactId)),
                firstValueFrom(this.outreach.getContactTextMessages(this.organizationId, contactId)),
            ]);
            if (version !== this.loadVersion)
                return;
            this.assertContext(contactId);
            this.contact.set({
                ...objectFromApi(contact, "contact", "data"),
                contact_id: contactId,
            });
            this.messages.set(arrayFromApi(history, "text_messages", "messages", "data", "items").map(normalizeSmsMessage));
        }
        catch (error) {
            if (version === this.loadVersion)
                this.showError(error);
        }
        finally {
            if (version === this.loadVersion)
                this.loading.set(false);
        }
    }
    openComposer() {
        if (this.loading() || this.busy())
            return;
        if (this.exclusion()) {
            this.error.set(this.exclusion());
            return;
        }
        this.body = "";
        this.schedule = false;
        this.scheduledAt = null;
        this.error.set("");
        this.composer.set(true);
    }
    async updateConsent(optIn) {
        if (this.busy() || this.loading() || !this.phone())
            return;
        const contactId = this.contactId();
        this.busy.set(true);
        this.error.set("");
        try {
            if (!(await confirmAction(optIn
                ? `Confirm that ${this.name()} agreed to receive SMS. Record this consent?`
                : `Record SMS opt-out for ${this.name()}?`)))
                return;
            this.assertContext(contactId);
            await firstValueFrom(this.outreach.updateTextConsent(this.organizationId, optIn, {
                contact_id: contactId,
                ContactID: contactId,
                phone_number: this.phone(),
                PhoneNumber: this.phone(),
                source: "crm-contact-profile",
                Source: "crm-contact-profile",
            }));
            this.assertContext(contactId);
            this.contact.update((contact) => ({
                ...contact,
                text_optin: optIn,
                phone_optin: optIn,
                sms_opted_out: !optIn,
                is_suppressed: !optIn,
            }));
            this.notice.set(optIn ? "SMS consent recorded." : "SMS opt-out recorded.");
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    async send() {
        if (this.busy() || this.loading())
            return;
        const contactId = this.contactId();
        this.error.set("");
        this.busy.set(true);
        try {
            this.assertContext(contactId);
            if (this.exclusion())
                throw new Error(this.exclusion());
            const body = this.body.trim();
            if (!body || body.length > 1600)
                throw new Error("Enter a message of 1–1600 characters.");
            const scheduledAt = this.schedule
                ? smsScheduledUtc(this.scheduledAt, this.timeZone())
                : null;
            const payload = {
                contact_id: contactId,
                ContactID: contactId,
                to_phone_number: this.phone(),
                ToPhoneNumber: this.phone(),
                body,
                Body: body,
            };
            if (!(await confirmAction(`${scheduledAt ? "Schedule" : "Send"} SMS to ${this.name()} (${this.phone()})?\n${scheduledAt ? this.displayTime(scheduledAt, this.timeZone()) : ""}\n\n${body}`)))
                return;
            this.assertContext(contactId);
            if (this.exclusion())
                throw new Error(this.exclusion());
            if (scheduledAt && new Date(scheduledAt).getTime() <= Date.now())
                throw new Error("Delivery time has passed. Choose a future time.");
            await firstValueFrom(scheduledAt
                ? this.outreach.scheduleTextMessage(this.organizationId, {
                    ...payload,
                    scheduled_at_utc: scheduledAt,
                    ScheduledAtUtc: scheduledAt,
                })
                : this.outreach.sendTextMessage(this.organizationId, payload));
            this.assertContext(contactId);
            this.composer.set(false);
            this.notice.set(scheduledAt
                ? "SMS scheduled successfully."
                : "SMS submitted for delivery.");
            await this.load();
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    async showDetails(message) {
        if (!message["id"])
            return;
        const contactId = this.contactId();
        this.detail.set(message);
        this.detailLoading.set(true);
        try {
            this.assertContext(contactId);
            const response = await firstValueFrom(this.outreach.getTextMessage(this.organizationId, String(message["id"])));
            this.assertContext(contactId);
            if (this.detail()?.["id"] === message["id"])
                this.detail.set(normalizeSmsMessage({
                    ...message,
                    ...objectFromApi(response, "send_text_message", "text_message", "message", "data"),
                }));
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.detailLoading.set(false);
        }
    }
    async cancel(message) {
        if (this.busy() || message["status"] !== "scheduled" || !message["id"])
            return;
        const contactId = this.contactId();
        this.busy.set(true);
        this.error.set("");
        try {
            if (!(await confirmAction("Cancel this scheduled SMS? This removes it from the delivery queue.")))
                return;
            this.assertContext(contactId);
            await firstValueFrom(this.outreach.cancelTextMessage(this.organizationId, String(message["id"])));
            this.assertContext(contactId);
            this.notice.set("Scheduled SMS cancelled.");
            await this.load();
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    static ɵfac = function CrmContactTextMessagesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CrmContactTextMessagesComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CrmContactTextMessagesComponent, selectors: [["app-crm-contact-text-messages"]], features: [i0.ɵɵProvidersFeature([PageService, SortService])], decls: 83, vars: 29, consts: [["messageGrid", ""], ["template", ""], ["content", ""], [1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "crm-admin-page", "crm-contact-sms-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row", "align-items-center"], [1, "col-md-8", "col-12"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/crm/sms-campaigns"], ["routerLink", "/crm/contacts"], [3, "routerLink"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "col-md-4", "col-12", "text-end"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "crm-guide-image"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "mb-3", 3, "routerLink"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Contact sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "crm-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "active", "routerLink"], [1, "tab-content", "flex-auto", "profileSetting-list-Content", "platform-panel", "p-3"], ["role", "alert", 1, "home-config-status", "error"], ["role", "status", 1, "home-config-status"], ["role", "status"], [1, "d-flex", "flex-wrap", "align-items-center", "justify-content-between", "gap-3", "mb-3"], ["ejs-button", "", 1, "btn", "custom-btn", "platform-primary-action", 3, "click", "disabled"], [1, "table-top-btns", "d-flex", "flex-wrap", "gap-3", "mb-3"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["placeholder", "Search text messages\u2026", 3, "input", "showClearButton", "value"], ["aria-hidden", "true"], ["width", "100%", 3, "dataSource", "allowPaging", "allowSorting", "pageSettings", "sortSettings"], ["field", "messageDate", "headerText", "Date", "width", "210", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "to_phone_number", "headerText", "Recipient Phone", "width", "170", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "body", "headerText", "Message", "width", "280", "textAlign", "Left", "headerTextAlign", "Left", "clipMode", "EllipsisWithTooltip"], ["field", "status", "headerText", "Status", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "delivered", "headerText", "Delivered", "width", "115", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "failed", "headerText", "Failed", "width", "100", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Actions", "width", "160", "textAlign", "Center", "headerTextAlign", "Center"], ["cssClass", "platform-dialog-form", "width", "600px", 3, "header", "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["cssClass", "platform-dialog-form", "header", "SMS Message Details", "width", "650px", 3, "visible", "isModal", "showCloseIcon"], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "routerLink"], ["ejs-button", "", 1, "btn", "custom-btn", "lightBtn", 3, "click"], ["ejs-button", "", "aria-label", "Cancel scheduled SMS", 1, "btn", "custom-btn", "lightBtn", 3, "disabled"], ["ejs-button", "", "aria-label", "Cancel scheduled SMS", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2", "text-danger"], ["cssClass", "platform-dialog-form", "width", "600px", 3, "close", "header", "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["role", "alert"], ["for", "contact-sms-phone"], ["id", "contact-sms-phone", 3, "value", "enabled"], ["for", "contact-sms-body"], ["id", "contact-sms-body", 3, "ngModelChange", "ngModel", "multiline", "enabled", "htmlAttributes"], ["for", "contact-sms-schedule"], ["id", "contact-sms-schedule", 3, "ngModelChange", "ngModel", "disabled"], [1, "platform-dialog-actions"], ["ejs-button", "", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], ["for", "contact-sms-time"], ["id", "contact-sms-time", 3, "ngModelChange", "ngModel", "enabled"], ["cssClass", "platform-dialog-form", "header", "SMS Message Details", "width", "650px", 3, "close", "visible", "isModal", "showCloseIcon"], [1, "crm-sms-message-body"], ["ejs-button", "", 1, "btn", "custom-btn", "platform-primary-action", 3, "click"]], template: function CrmContactTextMessagesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "h1", 8);
            i0.ɵɵtext(7, " Contact ");
            i0.ɵɵelementStart(8, "span", 9);
            i0.ɵɵtext(9, "Text Messages");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "nav", 10)(11, "ol", 11)(12, "li", 12)(13, "a", 13);
            i0.ɵɵtext(14, "SMS Campaigns");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 12)(16, "a", 14);
            i0.ɵɵtext(17, "Contacts");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "li", 12)(19, "a", 15);
            i0.ɵɵtext(20, "Contact Details");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(21, "li", 16);
            i0.ɵɵtext(22, " Text Messages ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(23, "div", 17);
            i0.ɵɵelement(24, "img", 18);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(25, "section", 19)(26, "article", 20)(27, "a", 21);
            i0.ɵɵtext(28, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "div", 22)(30, "aside", 23)(31, "div", 24);
            i0.ɵɵtext(32, "Contact Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(33, CrmContactTextMessagesComponent_For_34_Template, 4, 10, "a", 25, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "div", 26);
            i0.ɵɵconditionalCreate(36, CrmContactTextMessagesComponent_Conditional_36_Template, 2, 1, "p", 27);
            i0.ɵɵconditionalCreate(37, CrmContactTextMessagesComponent_Conditional_37_Template, 2, 1, "p", 28);
            i0.ɵɵconditionalCreate(38, CrmContactTextMessagesComponent_Conditional_38_Template, 2, 0, "p", 29);
            i0.ɵɵelementStart(39, "h2");
            i0.ɵɵtext(40);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "p");
            i0.ɵɵtext(42);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "div", 30)(44, "div")(45, "strong");
            i0.ɵɵtext(46, "SMS Consent Status:");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(47);
            i0.ɵɵelement(48, "br");
            i0.ɵɵtext(49);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "button", 31);
            i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_Template_button_click_50_listener() { return ctx.updateConsent(!ctx.hasConsent()); });
            i0.ɵɵtext(51);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(52, "p");
            i0.ɵɵtext(53);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(54, "h3");
            i0.ɵɵtext(55, "Message History");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "div", 32)(57, "label", 33)(58, "span", 34);
            i0.ɵɵtext(59, "Search text messages");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "ejs-textbox", 35);
            i0.ɵɵlistener("input", function CrmContactTextMessagesComponent_Template_ejs_textbox_input_60_listener($event) { return ctx.search.set($event.value || ""); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(61, "span", 36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "button", 31);
            i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_Template_button_click_62_listener() { return ctx.openComposer(); });
            i0.ɵɵtext(63, " Send Text Message ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(64, "button", 31);
            i0.ɵɵlistener("click", function CrmContactTextMessagesComponent_Template_button_click_64_listener() { return ctx.load(); });
            i0.ɵɵtext(65, " Refresh ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(66, CrmContactTextMessagesComponent_Conditional_66_Template, 2, 1, "p");
            i0.ɵɵelementStart(67, "ejs-grid", 37, 0)(69, "e-columns")(70, "e-column", 38);
            i0.ɵɵtemplate(71, CrmContactTextMessagesComponent_ng_template_71_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "e-column", 39)(74, "e-column", 40)(75, "e-column", 41)(76, "e-column", 42)(77, "e-column", 43);
            i0.ɵɵelementStart(78, "e-column", 44);
            i0.ɵɵtemplate(79, CrmContactTextMessagesComponent_ng_template_79_Template, 3, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()()()();
            i0.ɵɵconditionalCreate(81, CrmContactTextMessagesComponent_Conditional_81_Template, 3, 5, "ejs-dialog", 45);
            i0.ɵɵconditionalCreate(82, CrmContactTextMessagesComponent_Conditional_82_Template, 3, 3, "ejs-dialog", 46);
        } if (rf & 2) {
            let tmp_28_0;
            const messageGrid_r13 = i0.ɵɵreference(68);
            i0.ɵɵadvance(19);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(25, _c0, ctx.contactId()));
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(27, _c0, ctx.contactId()));
            i0.ɵɵadvance(6);
            i0.ɵɵrepeater(ctx.sections);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.error() ? 36 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.notice() ? 37 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 38 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.name());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.phone() || "No phone number");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", ctx.consentStatus());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("Total Messages: ", ctx.messages().length, " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy() || ctx.loading() || !ctx.phone());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.hasConsent() ? "Record Opt-Out" : "Record Opt-In", " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.timeZone() ? "Dates and delivery times use " + ctx.timeZone() + "." : "Organization time zone unavailable. Configure it before scheduling SMS.", " ");
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("showClearButton", true)("value", ctx.search());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy() || ctx.loading() || !!ctx.exclusion());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy() || ctx.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.exclusion() && !ctx.loading() ? 66 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("dataSource", ctx.rows())("allowPaging", true)("allowSorting", true)("pageSettings", ctx.pageSettings)("sortSettings", ctx.dateSort);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(messageGrid_r13, "messageDate"));
            i0.ɵɵadvance(11);
            i0.ɵɵconditional(ctx.composer() ? 81 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_28_0 = ctx.detail()) ? 82 : -1, tmp_28_0);
        } }, dependencies: [FormsModule, i1.NgControlStatus, i1.NgModel, RouterLink,
            ButtonModule, i2.ButtonComponent, SwitchModule, i2.SwitchComponent, DateTimePickerModule, i3.DateTimePickerComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, TextBoxModule, i5.TextBoxComponent, DialogModule, i6.DialogComponent, AccountWorkspaceHeaderComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmContactTextMessagesComponent, [{
        type: Component,
        args: [{ selector: "app-crm-contact-text-messages", imports: [
                    FormsModule,
                    RouterLink,
                    ButtonModule,
                    SwitchModule,
                    DateTimePickerModule,
                    GridModule,
                    TextBoxModule,
                    DialogModule,
                    AccountWorkspaceHeaderComponent,
                ], providers: [PageService, SortService], template: "<app-account-workspace-header />\n<main\n  class=\"platform-page inside-body-content campaign-admin web-campaign-page crm-admin-page crm-contact-sms-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row align-items-center\">\n        <div class=\"col-md-8 col-12\">\n          <h1 class=\"banner-title mb-4 text-white\">\n            Contact <span class=\"light-text\">Text Messages</span>\n          </h1>\n          <nav aria-label=\"breadcrumb\">\n            <ol class=\"breadcrumb breadcrumb-header\">\n              <li class=\"breadcrumb-item\">\n                <a routerLink=\"/crm/sms-campaigns\">SMS Campaigns</a>\n              </li>\n              <li class=\"breadcrumb-item\">\n                <a routerLink=\"/crm/contacts\">Contacts</a>\n              </li>\n              <li class=\"breadcrumb-item\">\n                <a [routerLink]=\"['/crm/contacts/edit', contactId()]\"\n                  >Contact Details</a\n                >\n              </li>\n              <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                Text Messages\n              </li>\n            </ol>\n          </nav>\n        </div>\n        <div class=\"col-md-4 col-12 text-end\">\n          <img\n            src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png\"\n            alt=\"\"\n            class=\"img-fluid topFeatures-icon-images crm-guide-image\"\n          />\n        </div>\n      </div>\n    </article>\n  </section>\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <a\n        ejs-button\n        class=\"ga-back-button btn custom-btn mb-3\"\n        [routerLink]=\"['/crm/contacts/edit', contactId()]\"\n        >Go Back</a\n      >\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu crm-sidebar\"\n          aria-label=\"Contact sections\"\n        >\n          <div class=\"web-menu-section-heading\">Contact Activity</div>\n          @for (section of sections; track section.slug) {\n            <a\n              ejs-button\n              class=\"web-campaign-menu-item\"\n              [class.active]=\"section.slug === 'text-messages'\"\n              [attr.aria-current]=\"\n                section.slug === 'text-messages' ? 'page' : null\n              \"\n              [routerLink]=\"['/crm/contacts', contactId(), section.slug]\"\n            >\n              <i [class]=\"'bi ' + section.icon\" aria-hidden=\"true\"></i\n              ><span>{{ section.label }}</span>\n            </a>\n          }\n        </aside>\n        <div\n          class=\"tab-content flex-auto profileSetting-list-Content platform-panel p-3\"\n        >\n          @if (error()) {\n            <p role=\"alert\" class=\"home-config-status error\">{{ error() }}</p>\n          }\n          @if (notice()) {\n            <p role=\"status\" class=\"home-config-status\">{{ notice() }}</p>\n          }\n          @if (loading()) {\n            <p role=\"status\">Loading contact and text messages\u2026</p>\n          }\n          <h2>{{ name() }}</h2>\n          <p>{{ phone() || \"No phone number\" }}</p>\n          <div\n            class=\"d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3\"\n          >\n            <div>\n              <strong>SMS Consent Status:</strong> {{ consentStatus()\n              }}<br />Total Messages: {{ messages().length }}\n            </div>\n            <button\n              ejs-button\n              class=\"btn custom-btn platform-primary-action\"\n              [disabled]=\"busy() || loading() || !phone()\"\n              (click)=\"updateConsent(!hasConsent())\"\n            >\n              {{ hasConsent() ? \"Record Opt-Out\" : \"Record Opt-In\" }}\n            </button>\n          </div>\n          <p>\n            {{\n              timeZone()\n                ? \"Dates and delivery times use \" + timeZone() + \".\"\n                : \"Organization time zone unavailable. Configure it before scheduling SMS.\"\n            }}\n          </p>\n          <h3>Message History</h3>\n          <div class=\"table-top-btns d-flex flex-wrap gap-3 mb-3\">\n            <label class=\"campaign-search web-search-box\"\n              ><span class=\"sr-only\">Search text messages</span\n              ><ejs-textbox\n                placeholder=\"Search text messages\u2026\"\n                [showClearButton]=\"true\"\n                [value]=\"search()\"\n                (input)=\"search.set($event.value || '')\" /><span\n                aria-hidden=\"true\"\n              ></span\n            ></label>\n            <button\n              ejs-button\n              class=\"btn custom-btn platform-primary-action\"\n              [disabled]=\"busy() || loading() || !!exclusion()\"\n              (click)=\"openComposer()\"\n            >\n              Send Text Message\n            </button>\n            <button\n              ejs-button\n              class=\"btn custom-btn platform-primary-action\"\n              [disabled]=\"busy() || loading()\"\n              (click)=\"load()\"\n            >\n              Refresh\n            </button>\n          </div>\n          @if (exclusion() && !loading()) {\n            <p>{{ exclusion() }}</p>\n          }\n          <ejs-grid\n            #messageGrid\n            [dataSource]=\"rows()\"\n            [allowPaging]=\"true\"\n            [allowSorting]=\"true\"\n            [pageSettings]=\"pageSettings\"\n            [sortSettings]=\"dateSort\"\n            width=\"100%\"\n          >\n            <e-columns>\n              <e-column\n                field=\"messageDate\"\n                headerText=\"Date\"\n                width=\"210\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n                [sortComparer]=\"compareGridDates(messageGrid, 'messageDate')\"\n                ><ng-template #template let-row>{{\n                  displayTime(row.messageDate, timeZone())\n                }}</ng-template></e-column\n              >\n              <e-column\n                field=\"to_phone_number\"\n                headerText=\"Recipient Phone\"\n                width=\"170\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              />\n              <e-column\n                field=\"body\"\n                headerText=\"Message\"\n                width=\"280\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n                clipMode=\"EllipsisWithTooltip\"\n              />\n              <e-column\n                field=\"status\"\n                headerText=\"Status\"\n                width=\"120\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              />\n              <e-column\n                field=\"delivered\"\n                headerText=\"Delivered\"\n                width=\"115\"\n                textAlign=\"Right\"\n                headerTextAlign=\"Right\"\n              />\n              <e-column\n                field=\"failed\"\n                headerText=\"Failed\"\n                width=\"100\"\n                textAlign=\"Right\"\n                headerTextAlign=\"Right\"\n              />\n              <e-column\n                headerText=\"Actions\"\n                width=\"160\"\n                textAlign=\"Center\"\n                headerTextAlign=\"Center\"\n                ><ng-template #template let-row>\n                  <button\n                    ejs-button\n                    class=\"btn custom-btn lightBtn\"\n                    (click)=\"showDetails(row)\"\n                  >\n                    View\n                  </button>\n                  @if (row.status === \"scheduled\") {\n                    <button\n                      ejs-button\n                      class=\"btn custom-btn lightBtn\"\n                      aria-label=\"Cancel scheduled SMS\"\n                      [disabled]=\"busy()\"\n                      (click)=\"cancel(row)\"\n                    >\n                      <i\n                        class=\"bi bi-trash2 text-danger\"\n                        aria-hidden=\"true\"\n                      ></i>\n                    </button>\n                  }</ng-template\n              ></e-column>\n            </e-columns>\n          </ejs-grid>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n@if (composer()) {\n  <ejs-dialog\n    cssClass=\"platform-dialog-form\"\n    [header]=\"'Send SMS to ' + name()\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"!busy()\"\n    [closeOnEscape]=\"!busy()\"\n    width=\"600px\"\n    (close)=\"composer.set(false)\"\n  >\n    <ng-template #content>\n      @if (error()) {\n        <p role=\"alert\">{{ error() }}</p>\n      }\n      <label for=\"contact-sms-phone\">To Mobile Number</label\n      ><ejs-textbox\n        id=\"contact-sms-phone\"\n        [value]=\"phone()\"\n        [enabled]=\"false\"\n      />\n      <label for=\"contact-sms-body\">Message</label\n      ><ejs-textbox\n        id=\"contact-sms-body\"\n        [(ngModel)]=\"body\"\n        [multiline]=\"true\"\n        [enabled]=\"!busy()\"\n        [htmlAttributes]=\"{ maxlength: '1600', rows: '4' }\"\n      />\n      <p>{{ segmentInfo(body) }}</p>\n      <label for=\"contact-sms-schedule\">Schedule for later</label\n      ><ejs-switch\n        id=\"contact-sms-schedule\"\n        [(ngModel)]=\"schedule\"\n        [disabled]=\"busy()\"\n      />\n      @if (schedule) {\n        <label for=\"contact-sms-time\"\n          >Delivery date/time ({{\n            timeZone() || \"organization time zone unavailable\"\n          }})</label\n        >\n        <ejs-datetimepicker\n          id=\"contact-sms-time\"\n          [(ngModel)]=\"scheduledAt\"\n          [enabled]=\"!busy() && !!timeZone()\"\n        />\n      }\n      <div class=\"platform-dialog-actions\">\n        <button\n          ejs-button\n          class=\"btn custom-btn lightBtn\"\n          [disabled]=\"busy()\"\n          (click)=\"composer.set(false)\"\n        >\n          Cancel\n        </button>\n        <button\n          ejs-button\n          class=\"btn custom-btn platform-primary-action\"\n          [disabled]=\"busy() || (schedule && !timeZone())\"\n          (click)=\"send()\"\n        >\n          {{ schedule ? \"Schedule SMS\" : \"Send Now\" }}\n        </button>\n      </div>\n    </ng-template>\n  </ejs-dialog>\n}\n@if (detail(); as message) {\n  <ejs-dialog\n    cssClass=\"platform-dialog-form\"\n    header=\"SMS Message Details\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"true\"\n    width=\"650px\"\n    (close)=\"detail.set(null)\"\n  >\n    <ng-template #content>\n      @if (detailLoading()) {\n        <p role=\"status\">Loading delivery details\u2026</p>\n      }\n      @if (error()) {\n        <p role=\"alert\">{{ error() }}</p>\n      }\n      <p><strong>To:</strong> {{ message[\"to_phone_number\"] }}</p>\n      <p><strong>Status:</strong> {{ message[\"status\"] }}</p>\n      <p>\n        <strong>Date:</strong>\n        {{ displayTime(message[\"messageDate\"], timeZone()) }}\n      </p>\n      <p class=\"crm-sms-message-body\">{{ message[\"body\"] }}</p>\n      <p>\n        <strong>Delivery:</strong> {{ message[\"delivered\"] }} delivered /\n        {{ message[\"failed\"] }} failed\n      </p>\n      @if (\n        message[\"error_code\"] ||\n        message[\"error_message\"] ||\n        message[\"status\"] === \"failed\"\n      ) {\n        <p role=\"alert\">\n          {{ message[\"error_code\"] }}\n          {{ message[\"error_message\"] || \"Delivery failed\" }}\n        </p>\n      }\n      <p><strong>Provider:</strong> {{ message[\"provider\"] || \"\u2014\" }}</p>\n      <button ejs-button class=\"btn custom-btn platform-primary-action\" (click)=\"detail.set(null)\">\n        Close\n      </button>\n    </ng-template>\n  </ejs-dialog>\n}\n", styles: ["/* Rendering uses the shared CRM and platform styles. */\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CrmContactTextMessagesComponent, { className: "CrmContactTextMessagesComponent", filePath: "src/app/features/crm/crm-contact-text-messages.component.ts", lineNumber: 64 }); })();
