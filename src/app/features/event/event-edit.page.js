import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { EventWorkspaceBannerComponent } from './event-workspace-banner.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { eventDateTime } from './event-datetime';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { EventService, objectFromApi } from './event.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-dropdowns";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-calendars";
import * as i5 from "@angular/forms";
const _c0 = ["selectFile"];
const _c1 = a0 => ["/event", a0, "tickettypes"];
const _c2 = a0 => ({ "is-invalid": a0 });
const _c3 = () => ["onetime", "daily", "weekly", "monthly"];
const _c4 = () => ({ text: "name", value: "value" });
function EventEditPage_button_8_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 34);
    i0.ɵɵlistener("click", function EventEditPage_button_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.packageEditor?.editing() ? ctx_r1.packageEditor?.cancel() : ctx_r1.showPackages.set(false)); });
    i0.ɵɵtext(1, " Go Back ");
    i0.ɵɵelementEnd();
} }
function EventEditPage_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 35);
    i0.ɵɵtext(1, "Go Back");
    i0.ɵɵelementEnd();
} }
function EventEditPage_a_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 36);
    i0.ɵɵtext(1, "Ticket Types");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c1, ctx_r1.eventId));
} }
function EventEditPage_p_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function EventEditPage_button_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 38);
    i0.ɵɵelement(1, "img", 39);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Ticket Types");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c1, ctx_r1.eventId));
} }
function EventEditPage_div_45_small_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 85);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function EventEditPage_div_45_Conditional_37_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 88);
    i0.ɵɵtext(1, "Repeat every number of months");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(2, "ejs-numerictextbox", 89);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("min", 1)("decimals", 0);
    i0.ɵɵcontrol();
} }
function EventEditPage_div_45_Conditional_37_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 90);
    i0.ɵɵtext(1, "Days of the week");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(2, "ejs-multiselect", 91);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.weekDays)("fields", i0.ɵɵpureFunction0(4, _c4))("zIndex", 1100)("allowFiltering", true);
    i0.ɵɵcontrol();
} }
function EventEditPage_div_45_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, EventEditPage_div_45_Conditional_37_Conditional_0_Template, 3, 2)(1, EventEditPage_div_45_Conditional_37_Conditional_1_Template, 3, 5);
    i0.ɵɵelementStart(2, "label", 86);
    i0.ɵɵtext(3, "Repeat until (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-datepicker", 87);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r1.eventForm.controls.recurrence.value === "monthly" ? 0 : 1);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function EventEditPage_div_45_small_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 85);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function EventEditPage_div_45_img_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 92);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function EventEditPage_div_45_ng_template_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 93);
} }
function EventEditPage_div_45_button_55_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 94);
    i0.ɵɵlistener("keydown", function EventEditPage_div_45_button_55_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function EventEditPage_div_45_button_55_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 95);
    i0.ɵɵelementEnd();
} }
function EventEditPage_div_45_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 40)(1, "form", 41)(2, "div", 42)(3, "div", 43)(4, "section", 44)(5, "h2");
    i0.ɵɵtext(6, "Event Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 45)(8, "div", 46)(9, "label", 47);
    i0.ɵɵtext(10, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-textbox", 48);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(12, EventEditPage_div_45_small_12_Template, 2, 0, "small", 49);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 46)(14, "label", 47);
    i0.ɵɵtext(15, "Campaign Association");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-dropdownlist", 50);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 51)(18, "label", 47);
    i0.ɵɵtext(19, "Start Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-datepicker", 52);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 51)(22, "label", 47);
    i0.ɵɵtext(23, "Start Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(24, "ejs-timepicker", 53);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "div", 51)(26, "label", 47);
    i0.ɵɵtext(27, "End Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(28, "ejs-datepicker", 54);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div", 51)(30, "label", 47);
    i0.ɵɵtext(31, "End Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(32, "ejs-timepicker", 55);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "div", 56)(34, "label", 57);
    i0.ɵɵtext(35, "Recurrence");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(36, "ejs-dropdownlist", 58);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(37, EventEditPage_div_45_Conditional_37_Template, 5, 1);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(38, "div", 59)(39, "label", 47);
    i0.ɵɵtext(40, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(41, "ejs-textbox", 60);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(42, EventEditPage_div_45_small_42_Template, 2, 0, "small", 49);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(43, "div", 61)(44, "section", 62)(45, "h2");
    i0.ɵɵtext(46, "Media & Visibility");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "div", 45)(48, "div", 46)(49, "label", 47);
    i0.ɵɵtext(50, "Logo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "div", 63);
    i0.ɵɵlistener("click", function EventEditPage_div_45_Template_div_click_51_listener() { i0.ɵɵrestoreView(_r3); const selectFile_r4 = i0.ɵɵreference(57); return i0.ɵɵresetView(selectFile_r4.click()); });
    i0.ɵɵtemplate(52, EventEditPage_div_45_img_52_Template, 1, 1, "img", 64)(53, EventEditPage_div_45_ng_template_53_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(55, EventEditPage_div_45_button_55_Template, 2, 0, "button", 65);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(56, "app-file-picker", 66, 1);
    i0.ɵɵlistener("selected", function EventEditPage_div_45_Template_app_file_picker_selected_56_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.clickUpload($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(58, "div", 46)(59, "label", 47);
    i0.ɵɵtext(60, "Video Link");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(61, "ejs-textbox", 67);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "div", 68)(63, "label", 69);
    i0.ɵɵtext(64, "Make available on Web Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(65, "ejs-switch", 70);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(66, "div", 68)(67, "label", 69);
    i0.ɵɵtext(68, "Additional Information Required");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(69, "ejs-switch", 71);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(70, "section", 72)(71, "h2");
    i0.ɵɵtext(72, "Location");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "div", 45)(74, "div", 46)(75, "label", 47);
    i0.ɵɵtext(76, "Location Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(77, "ejs-textbox", 73);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(78, "div", 46)(79, "label", 47);
    i0.ɵɵtext(80, "Address Line 1");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(81, "ejs-textbox", 74);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "div", 46)(83, "label", 47);
    i0.ɵɵtext(84, "Address Line 2");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(85, "ejs-textbox", 75);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "div", 76)(87, "label", 47);
    i0.ɵɵtext(88, "State");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(89, "ejs-textbox", 77);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(90, "div", 78)(91, "label", 47);
    i0.ɵɵtext(92, "City");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(93, "ejs-textbox", 79);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(94, "div", 76)(95, "label", 47);
    i0.ɵɵtext(96, "Zip Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(97, "ejs-textbox", 80);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelement(98, "app-registration-additional-info", 81);
    i0.ɵɵelementStart(99, "div", 82)(100, "button", 83);
    i0.ɵɵlistener("click", function EventEditPage_div_45_Template_button_click_100_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.saveEvent()); });
    i0.ɵɵtext(101, " Save Event ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(102, "button", 84);
    i0.ɵɵtext(103, " Cancel ");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const uploadPrompt_r6 = i0.ɵɵreference(54);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r1.eventForm);
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(25, _c2, ctx_r1.showFieldError("name")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.showFieldError("name"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("fields", ctx_r1.campaignFields)("dataSource", ctx_r1.campaigns())("zIndex", 1100)("allowFiltering", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("strictMode", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("step", 15);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("strictMode", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("step", 15);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", i0.ɵɵpureFunction0(27, _c3))("zIndex", 1100)("allowFiltering", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.eventForm.controls.recurrence.value !== "onetime" ? 37 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(28, _c2, ctx_r1.showFieldError("description")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.showFieldError("description"));
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("ngIf", ctx_r1.previewUrl())("ngIfElse", uploadPrompt_r6);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.previewUrl());
    i0.ɵɵadvance(6);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(8);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", !ctx_r1.eventForm.controls.required_additional_info.value)("enabled", ctx_r1.eventForm.controls.required_additional_info.value)("moduleId", ctx_r1.eventId);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.saving());
} }
function EventEditPage_app_sponsorship_packages_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-sponsorship-packages", 96);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("eventId", ctx_r1.eventId)("eventType", ctx_r1.eventType);
} }
export class EventEditPage {
    packageEditor;
    selectFile;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    eventService = inject(EventService);
    campaignService = inject(CampaignService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    showPackages = signal(this.route.snapshot.queryParamMap?.get('section') === 'sponsorshippackages', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showPackages" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    campaigns = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaigns" }] : /* istanbul ignore next */ []));
    campaignFields = { text: 'name', value: 'campaign_id' };
    previewUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    eventId = '';
    eventType = 'event';
    weekDays = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
    ].map((name, value) => ({ name, value }));
    uploadedImage = '';
    deleteImage = false;
    eventForm = this.fb.nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        campaign_id: ['', Validators.required],
        recurrence: ['onetime'],
        days_in_week: this.fb.nonNullable.control([]),
        recurring_interval: [1, [Validators.min(1)]],
        recurring_end_datetime: [null],
        event_start_date: [null, Validators.required],
        event_start_time: [null, Validators.required],
        event_end_date: [null],
        event_end_time: [null],
        video_url: [''],
        description: ['', [Validators.required, Validators.pattern(/\S/)]],
        image_url: [''],
        open: [false],
        required_additional_info: [false],
        location_name: ['', [Validators.required, Validators.pattern(/\S/)]],
        street_1: ['', [Validators.required, Validators.pattern(/\S/)]],
        street_2: [''],
        state: ['', [Validators.required, Validators.pattern(/\S/)]],
        city: ['', [Validators.required, Validators.pattern(/\S/)]],
        postal_code: ['', [Validators.required, Validators.pattern(/(^\d{5}$)|(^\d{5}-\d{4}$)/)]],
    });
    ngOnInit() {
        this.eventId = stringValue(this.route.snapshot.paramMap.get('eventid'));
        this.loadCampaigns();
        if (this.eventId) {
            this.loadEvent();
        }
    }
    showFieldError(field) {
        const control = this.eventForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    clickUpload(file) {
        if (!file) {
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            this.uploadedImage = stringValue(reader.result);
            this.previewUrl.set(this.uploadedImage);
            this.deleteImage = false;
        };
        reader.readAsDataURL(file);
    }
    removeImage(event) {
        event?.stopPropagation();
        this.uploadedImage = '';
        this.previewUrl.set('');
        this.eventForm.patchValue({ image_url: '' });
        this.deleteImage = true;
        this.selectFile?.clear();
    }
    saveEvent(configurePackages = false) {
        if (this.saving())
            return;
        if (this.eventForm.invalid) {
            this.eventForm.markAllAsTouched();
            return;
        }
        const session = this.sessions.session();
        const organizationId = stringValue(organizationIdFor(session));
        if (!session || !organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        const value = this.eventForm.getRawValue();
        const start = eventDateTime(value.event_start_date, value.event_start_time);
        const end = eventDateTime(value.event_end_date, value.event_end_time);
        if (value.recurrence === 'onetime' && (!end || !start || end <= start)) {
            this.setStatus('error', 'Choose an event end date and time after its start.');
            return;
        }
        if (value.recurring_end_datetime &&
            start &&
            value.recurring_end_datetime.getTime() < new Date(start).getTime()) {
            this.setStatus('error', 'The recurrence end date must follow the start date.');
            return;
        }
        const request = {
            account_id: session.accountId,
            owner_account_id: organizationId,
            event_id: this.eventId || undefined,
            organization_id: organizationId,
            name: value.name,
            campaign_id: value.campaign_id || undefined,
            event_datetime: eventDateTime(value.event_start_date, value.event_start_time),
            event_end_datetime: value.recurrence === 'onetime'
                ? eventDateTime(value.event_end_date, value.event_end_time)
                : null,
            recurring_settings: {
                frequency: value.recurrence,
                ...(value.recurrence === 'monthly'
                    ? {
                        day_in_month: value.event_start_date?.getDate(),
                        recurring_interval: value.recurring_interval,
                    }
                    : {}),
                ...(['weekly', 'daily'].includes(value.recurrence)
                    ? { days_in_week: value.days_in_week }
                    : {}),
                ...(value.recurrence !== 'onetime'
                    ? { recurring_end_date: value.recurring_end_datetime }
                    : {}),
            },
            recurring_end_datetime: value.recurring_end_datetime,
            video_url: value.video_url,
            description: value.description,
            base64_image: this.uploadedImage || undefined,
            image_url: value.image_url || undefined,
            delete_image: this.deleteImage,
            open: value.open,
            require_additional_info: value.required_additional_info,
            location_name: value.location_name,
            location: {
                street_1: value.street_1,
                street_2: value.street_2,
                state: value.state,
                city: value.city,
                postal_code: value.postal_code,
            },
        };
        this.saving.set(true);
        const request$ = this.eventId
            ? this.eventService.updateOrganizationEvent(this.eventId, request)
            : this.eventService.saveOrganizationEvent(request);
        request$.subscribe({
            next: (response) => {
                this.saving.set(false);
                this.setStatus('success', this.eventId ? 'Event updated successfully.' : 'Event saved successfully.');
                if (configurePackages) {
                    const saved = objectFromApi(response, 'event', 'ticketEvent');
                    const id = this.eventId || stringValue(saved.event_id || saved.id);
                    if (!id) {
                        this.setStatus('info', 'Event saved. Open it from Event Management to configure sponsorship packages.');
                        return;
                    }
                    this.eventId = id;
                    this.showPackages.set(true);
                    void this.router.navigate(['/event/edit', id], {
                        queryParams: { section: 'sponsorshippackages' },
                        replaceUrl: true,
                    });
                }
                else {
                    void this.router.navigate(['/event']);
                }
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save event.'));
            },
        });
    }
    loadCampaigns() {
        const organizationId = stringValue(organizationIdFor(this.sessions.session()));
        if (!organizationId) {
            return;
        }
        this.campaignService.getCampaigns(organizationId).subscribe({
            next: (response) => this.campaigns.set(Array.isArray(response) ? response : []),
            error: () => undefined,
        });
    }
    loadEvent() {
        const organizationId = stringValue(organizationIdFor(this.sessions.session()));
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading event...');
        this.eventService.getOrganizationEventDetails(organizationId, this.eventId).subscribe({
            next: (response) => {
                const event = objectFromApi(response, 'event', 'ticketEvent');
                const imageUrl = stringValue(event.image_url ?? event.image_uri ?? event.image);
                const location = event.location ?? {};
                this.eventType = event.event_type || 'event';
                this.eventForm.patchValue({
                    name: stringValue(event.name),
                    campaign_id: stringValue(event.campaign_id),
                    event_start_date: dateValue(event.event_start_date ?? event.event_datetime),
                    event_start_time: dateValue(event.event_start_time ?? event.event_datetime),
                    event_end_date: dateValue(event.event_end_date ?? event.event_end_datetime),
                    event_end_time: dateValue(event.event_end_time ?? event.event_end_datetime),
                    video_url: stringValue(event.video_url),
                    description: stringValue(event.description),
                    image_url: imageUrl,
                    open: event.open === true,
                    required_additional_info: (event.require_additional_info ?? event.required_additional_info) === true,
                    recurrence: event.recurring_settings?.frequency || event.recurrence || 'onetime',
                    days_in_week: event.recurring_settings?.days_in_week || [],
                    recurring_interval: event.recurring_settings?.recurring_interval || 1,
                    recurring_end_datetime: dateValue(event.recurring_settings?.recurring_end_date ?? event.recurring_end_datetime),
                    location_name: stringValue(event.location_name),
                    street_1: stringValue(location.street_1),
                    street_2: stringValue(location.street_2),
                    state: stringValue(location.state),
                    city: stringValue(location.city),
                    postal_code: stringValue(location.postal_code),
                });
                this.previewUrl.set(imageUrl);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load event.')),
        });
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function EventEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventEditPage, selectors: [["app-event-edit-page"]], viewQuery: function EventEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(SponsorshipPackagesComponent, 5)(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.packageEditor = _t.first);
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 47, vars: 17, consts: [["uploadPrompt", ""], ["selectFile", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "event-admin-page"], [3, "editEvent", "managePackages", "eventEditor", "sponsorship", "eventId", "editing", "packageId"], [1, "terms-sections-list", "pb-0", "pt-4"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "type", "button", "class", "ga-back-button btn custom-btn lightBtn py-2 mb-3", 3, "click", 4, "ngIf"], ["ejs-button", "", "routerLink", "/event", "class", "ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center", 4, "ngIf"], ["ejs-button", "", "class", "btn custom-btn addstoreBtn py-2 mb-3 align-self-center", 3, "routerLink", 4, "ngIf"], [1, "terms-sections-list", "pt-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Event sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "event-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click"], ["src", "/assets/images/new-ui-image/event-sideimage.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "title", "Manage sponsorship packages", 1, "web-campaign-menu-item", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-heart-fill", "event-packages-tab-icon"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "routerLink", 4, "ngIf"], ["ejs-button", "", "type", "button", "routerLink", "/event/attributes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/ticket-attr-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/pricecategory", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/price-cat-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], [3, "eventId"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active", "px-lg-3", "px-md-3", "px-sm-0", "px-0"], [1, "profile-settings"], ["class", "tabel-data table-preview-box event-form-card", 3, "formGroup", 4, "ngIf"], [3, "eventId", "eventType", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3", 3, "click"], ["ejs-button", "", "routerLink", "/event", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", "align-self-center", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/ticket-types.png", "alt", "", "aria-hidden", "true"], [1, "tabel-data", "table-preview-box", "event-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0", "channel-information-form-row"], [1, "platform-information-grid", "channel-information-grid"], ["aria-label", "Event Details", 1, "platform-information-section", "platform-information-details"], [1, "row"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "campaign_id", "placeholder", "Select Campaign", "popupHeight", "300px", 1, "custom-form-control", 3, "fields", "dataSource", "zIndex", "allowFiltering"], [1, "form-group", "mb-2", "col-sm-6"], ["formControlName", "event_start_date", "placeholder", "Select Start Date", 3, "strictMode"], ["formControlName", "event_start_time", "placeholder", "Select Start Time", 3, "step"], ["formControlName", "event_end_date", "placeholder", "Select End Date", 3, "strictMode"], ["formControlName", "event_end_time", "placeholder", "Select End Time", 3, "step"], [1, "form-group", "col-12"], ["for", "event-recurrence"], ["id", "event-recurrence", "formControlName", "recurrence", "popupHeight", "300px", 3, "dataSource", "zIndex", "allowFiltering"], [1, "form-group", "mb-2", "col-sm-12", "platform-information-description"], ["formControlName", "description", "placeholder", "Description", 3, "multiline", "ngClass"], [1, "platform-information-column"], ["aria-label", "Media & Visibility", 1, "platform-information-section"], [1, "store-logo-box", "store-upload-box", "position-relative", "text-center", 3, "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Logo", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["formControlName", "video_url", "placeholder", "Paste Your Youtube Video Link"], [1, "form-group", "mb-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "open"], ["formControlName", "required_additional_info"], ["aria-label", "Location", 1, "platform-information-section"], ["formControlName", "location_name", "placeholder", "Location Name"], ["formControlName", "street_1", "placeholder", "Address Line 1"], ["formControlName", "street_2", "placeholder", "Address Line 2"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field"], ["formControlName", "state", "placeholder", "State"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field", "address-locality-field--city"], ["formControlName", "city", "placeholder", "City"], ["formControlName", "postal_code", "placeholder", "Zip Code"], ["source", "event", 3, "hidden", "enabled", "moduleId"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/event", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "e-error"], ["for", "event-repeat-end"], ["id", "event-repeat-end", "formControlName", "recurring_end_datetime"], ["for", "event-interval"], ["id", "event-interval", "formControlName", "recurring_interval", "format", "n0", 3, "min", "decimals"], ["for", "event-days"], ["id", "event-days", "formControlName", "days_in_week", "popupHeight", "300px", 3, "dataSource", "fields", "zIndex", "allowFiltering"], ["alt", "Logo", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [3, "eventId", "eventType"]], template: function EventEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "app-event-workspace-banner", 3);
            i0.ɵɵlistener("editEvent", function EventEditPage_Template_app_event_workspace_banner_editEvent_2_listener() { return ctx.showPackages.set(false); })("managePackages", function EventEditPage_Template_app_event_workspace_banner_managePackages_2_listener($event) { $event.preventDefault(); return ctx.packageEditor?.cancel(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "section", 4)(4, "article", 5)(5, "div", 6)(6, "div", 7)(7, "div", 8);
            i0.ɵɵtemplate(8, EventEditPage_button_8_Template, 2, 0, "button", 9)(9, EventEditPage_a_9_Template, 2, 0, "a", 10)(10, EventEditPage_a_10_Template, 2, 3, "a", 11);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(11, "section", 12)(12, "article", 5);
            i0.ɵɵtemplate(13, EventEditPage_p_13_Template, 2, 2, "p", 13);
            i0.ɵɵelementStart(14, "div", 14)(15, "aside", 15)(16, "div", 16);
            i0.ɵɵtext(17, "Event");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "button", 17);
            i0.ɵɵlistener("click", function EventEditPage_Template_button_click_18_listener() { return ctx.showPackages.set(false); });
            i0.ɵɵelement(19, "img", 18);
            i0.ɵɵelementStart(20, "span");
            i0.ɵɵtext(21, "Events");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "button", 19);
            i0.ɵɵlistener("click", function EventEditPage_Template_button_click_22_listener() { return ctx.showPackages.set(true); });
            i0.ɵɵelement(23, "i", 20);
            i0.ɵɵelementStart(24, "span");
            i0.ɵɵtext(25, "Sponsorships");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "div", 16);
            i0.ɵɵtext(27, "Ticketing");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(28, EventEditPage_button_28_Template, 4, 3, "button", 21);
            i0.ɵɵelementStart(29, "button", 22);
            i0.ɵɵelement(30, "img", 23);
            i0.ɵɵelementStart(31, "span");
            i0.ɵɵtext(32, "Attributes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "button", 24);
            i0.ɵɵelement(34, "img", 25);
            i0.ɵɵelementStart(35, "span");
            i0.ɵɵtext(36, "Price Categories");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(37, "button", 26);
            i0.ɵɵelement(38, "img", 27);
            i0.ɵɵelementStart(39, "span");
            i0.ɵɵtext(40, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(41, "app-event-order-navigation", 28);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "section", 29)(43, "section", 30)(44, "div", 31);
            i0.ɵɵtemplate(45, EventEditPage_div_45_Template, 104, 30, "div", 32)(46, EventEditPage_app_sponsorship_packages_46_Template, 1, 2, "app-sponsorship-packages", 33);
            i0.ɵɵelementEnd()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("eventEditor", true)("sponsorship", ctx.showPackages())("eventId", ctx.eventId)("editing", ctx.packageEditor?.editing() ?? false)("packageId", ctx.packageEditor?.packageId ?? "");
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", ctx.showPackages());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.showPackages());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.eventId && !ctx.showPackages());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(5);
            i0.ɵɵclassProp("active", !ctx.showPackages());
            i0.ɵɵadvance(4);
            i0.ɵɵclassProp("active", ctx.showPackages());
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", ctx.eventId);
            i0.ɵɵadvance(13);
            i0.ɵɵproperty("eventId", ctx.eventId);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", !ctx.showPackages());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showPackages());
        } }, dependencies: [RegistrationAdditionalInfoComponent,
            EventWorkspaceBannerComponent,
            EventOrderNavigationComponent,
            MultiSelectModule, i1.MultiSelectComponent, NumericTextBoxModule, i2.NumericTextBoxComponent, SponsorshipPackagesComponent,
            AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i3.ButtonComponent, DatePickerModule, i4.DatePickerComponent, DropDownListModule, i1.DropDownListComponent, NgClass,
            NgIf,
            ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i3.SwitchComponent, TextBoxModule, i2.TextBoxComponent, TimePickerModule, i4.TimePickerComponent], styles: [".web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventEditPage, [{
        type: Component,
        args: [{ selector: 'app-event-edit-page', imports: [
                    RegistrationAdditionalInfoComponent,
                    EventWorkspaceBannerComponent,
                    EventOrderNavigationComponent,
                    MultiSelectModule,
                    NumericTextBoxModule,
                    SponsorshipPackagesComponent,
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    DatePickerModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                    TimePickerModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page event-admin-page\"\n>\n  <app-event-workspace-banner\n    [eventEditor]=\"true\"\n    [sponsorship]=\"showPackages()\"\n    [eventId]=\"eventId\"\n    [editing]=\"packageEditor?.editing() ?? false\"\n    [packageId]=\"packageEditor?.packageId ?? ''\"\n    (editEvent)=\"showPackages.set(false)\"\n    (managePackages)=\"$event.preventDefault(); packageEditor?.cancel()\"\n  />\n\n  <section class=\"terms-sections-list pb-0 pt-4\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <button\n              ejs-button\n              *ngIf=\"showPackages()\"\n              type=\"button\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3\"\n              (click)=\"packageEditor?.editing() ? packageEditor?.cancel() : showPackages.set(false)\"\n            >\n              Go Back\n            </button>\n            <a\n              ejs-button\n              *ngIf=\"!showPackages()\"\n              routerLink=\"/event\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"eventId && !showPackages()\"\n              [routerLink]=\"['/event', eventId, 'tickettypes']\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3 align-self-center\"\n              >Ticket Types</a\n            >\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar\"\n          aria-label=\"Event sections\"\n        >\n          <div class=\"web-menu-section-heading\">Event</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"!showPackages()\"\n            (click)=\"showPackages.set(false)\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/event-sideimage.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Events</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"showPackages()\"\n            title=\"Manage sponsorship packages\"\n            (click)=\"showPackages.set(true)\"\n          >\n            <i class=\"bi bi-heart-fill event-packages-tab-icon\" aria-hidden=\"true\"></i\n            ><span>Sponsorships</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Ticketing</div>\n          <button\n            ejs-button\n            *ngIf=\"eventId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/event', eventId, 'tickettypes']\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/ticket-types.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Ticket Types</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/attributes\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/ticket-attr-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Attributes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/pricecategory\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/price-cat-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Price Categories</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <app-event-order-navigation [eventId]=\"eventId\" />\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active px-lg-3 px-md-3 px-sm-0 px-0\">\n            <div class=\"profile-settings\">\n              <div\n                *ngIf=\"!showPackages()\"\n                class=\"tabel-data table-preview-box event-form-card\"\n                [formGroup]=\"eventForm\"\n              >\n                <form class=\"edit-store-form-update\">\n                  <div class=\"form-row row w-100 m-0 channel-information-form-row\">\n                    <div class=\"platform-information-grid channel-information-grid\">\n                      <section\n                        class=\"platform-information-section platform-information-details\"\n                        aria-label=\"Event Details\"\n                      >\n                        <h2>Event Details</h2>\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Name</label>\n                            <ejs-textbox\n                              formControlName=\"name\"\n                              placeholder=\"Name\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                              >Name is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Campaign Association</label>\n                            <ejs-dropdownlist\n                              [fields]=\"campaignFields\"\n                              [dataSource]=\"campaigns()\"\n                              formControlName=\"campaign_id\"\n                              class=\"custom-form-control\"\n                              placeholder=\"Select Campaign\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [allowFiltering]=\"true\"\n                            ></ejs-dropdownlist>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Start Date</label>\n                            <ejs-datepicker\n                              formControlName=\"event_start_date\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select Start Date\"\n                            ></ejs-datepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Start Time</label>\n                            <ejs-timepicker\n                              formControlName=\"event_start_time\"\n                              placeholder=\"Select Start Time\"\n                              [step]=\"15\"\n                            ></ejs-timepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">End Date</label>\n                            <ejs-datepicker\n                              formControlName=\"event_end_date\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select End Date\"\n                            ></ejs-datepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">End Time</label>\n                            <ejs-timepicker\n                              formControlName=\"event_end_time\"\n                              placeholder=\"Select End Time\"\n                              [step]=\"15\"\n                            ></ejs-timepicker>\n                          </div>\n\n                          <div class=\"form-group col-12\">\n                            <label for=\"event-recurrence\">Recurrence</label\n                            ><ejs-dropdownlist\n                              id=\"event-recurrence\"\n                              [dataSource]=\"['onetime', 'daily', 'weekly', 'monthly']\"\n                              formControlName=\"recurrence\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [allowFiltering]=\"true\"\n                            />\n                            @if (eventForm.controls.recurrence.value !== 'onetime') {\n                              @if (eventForm.controls.recurrence.value === 'monthly') {\n                                <label for=\"event-interval\">Repeat every number of months</label\n                                ><ejs-numerictextbox\n                                  id=\"event-interval\"\n                                  formControlName=\"recurring_interval\"\n                                  [min]=\"1\"\n                                  [decimals]=\"0\"\n                                  format=\"n0\"\n                                />\n                              } @else {\n                                <label for=\"event-days\">Days of the week</label\n                                ><ejs-multiselect\n                                  id=\"event-days\"\n                                  [dataSource]=\"weekDays\"\n                                  [fields]=\"{ text: 'name', value: 'value' }\"\n                                  formControlName=\"days_in_week\"\n                                  popupHeight=\"300px\"\n                                  [zIndex]=\"1100\"\n                                  [allowFiltering]=\"true\"\n                                />\n                              }\n                              <label for=\"event-repeat-end\">Repeat until (optional)</label\n                              ><ejs-datepicker\n                                id=\"event-repeat-end\"\n                                formControlName=\"recurring_end_datetime\"\n                              />\n                            }\n                          </div>\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12 platform-information-description\">\n                          <label class=\"form-lable-update\">Description</label>\n                          <ejs-textbox\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            placeholder=\"Description\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description is required</small\n                          >\n                        </div>\n                      </section>\n                      <div class=\"platform-information-column\">\n                        <section\n                          class=\"platform-information-section\"\n                          aria-label=\"Media &amp; Visibility\"\n                        >\n                          <h2>Media &amp; Visibility</h2>\n                          <div class=\"row\">\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Logo</label>\n                              <div\n                                class=\"store-logo-box store-upload-box position-relative text-center\"\n                                (click)=\"selectFile.click()\"\n                              >\n                                <img\n                                  *ngIf=\"previewUrl(); else uploadPrompt\"\n                                  [src]=\"previewUrl()\"\n                                  class=\"img-fluid uploadFileImgStoreLogo\"\n                                  alt=\"Logo\"\n                                />\n                                <ng-template #uploadPrompt>\n                                  <img\n                                    src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                                    class=\"img-fluid uploadFileImgStoreLogo\"\n                                    alt=\"\"\n                                    aria-hidden=\"true\"\n                                  />\n                                </ng-template>\n                                <button\n                                  (keydown)=\"$event.stopPropagation()\"\n                                  aria-label=\"Delete image\"\n                                  ejs-button\n                                  *ngIf=\"previewUrl()\"\n                                  type=\"button\"\n                                  class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                                  title=\"Remove image\"\n                                  (click)=\"$event.stopPropagation(); removeImage($event)\"\n                                >\n                                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                                </button>\n                              </div>\n                              <app-file-picker\n                                #selectFile\n                                accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                                hidden\n                                (selected)=\"clickUpload($event)\"\n                              ></app-file-picker>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Video Link</label>\n                              <ejs-textbox\n                                formControlName=\"video_url\"\n                                placeholder=\"Paste Your Youtube Video Link\"\n                              ></ejs-textbox>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Make available on Web Page</label\n                              >\n                              <ejs-switch formControlName=\"open\"></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Additional Information Required</label\n                              >\n                              <ejs-switch formControlName=\"required_additional_info\"></ejs-switch>\n                            </div>\n                          </div>\n                        </section>\n                        <section class=\"platform-information-section\" aria-label=\"Location\">\n                          <h2>Location</h2>\n                          <div class=\"row\">\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Location Name</label>\n                              <ejs-textbox\n                                formControlName=\"location_name\"\n                                placeholder=\"Location Name\"\n                              ></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Address Line 1</label>\n                              <ejs-textbox\n                                formControlName=\"street_1\"\n                                placeholder=\"Address Line 1\"\n                              ></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Address Line 2</label>\n                              <ejs-textbox\n                                formControlName=\"street_2\"\n                                placeholder=\"Address Line 2\"\n                              ></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                              <label class=\"form-lable-update\">State</label>\n                              <ejs-textbox\n                                formControlName=\"state\"\n                                placeholder=\"State\"\n                              ></ejs-textbox>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-4 address-locality-field address-locality-field--city\"\n                            >\n                              <label class=\"form-lable-update\">City</label>\n                              <ejs-textbox formControlName=\"city\" placeholder=\"City\"></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                              <label class=\"form-lable-update\">Zip Code</label>\n                              <ejs-textbox\n                                formControlName=\"postal_code\"\n                                placeholder=\"Zip Code\"\n                              ></ejs-textbox>\n                            </div>\n                          </div>\n                        </section>\n                      </div>\n                    </div>\n                    <app-registration-additional-info\n                      [hidden]=\"!eventForm.controls.required_additional_info.value\"\n                      [enabled]=\"eventForm.controls.required_additional_info.value\"\n                      source=\"event\"\n                      [moduleId]=\"eventId\"\n                    />\n                    <div\n                      class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2 me-2\"\n                        [disabled]=\"saving()\"\n                        (click)=\"saveEvent()\"\n                      >\n                        Save Event\n                      </button>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn pinkBtn py-2\"\n                        routerLink=\"/event\"\n                      >\n                        Cancel\n                      </button>\n                    </div>\n                  </div>\n                </form>\n              </div>\n              <app-sponsorship-packages\n                *ngIf=\"showPackages()\"\n                [eventId]=\"eventId\"\n                [eventType]=\"eventType\"\n              />\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n", styles: [".web-campaign-menu-item {\n  text-transform: none;\n}\n"] }]
    }], null, { packageEditor: [{
            type: ViewChild,
            args: [SponsorshipPackagesComponent]
        }], selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventEditPage, { className: "EventEditPage", filePath: "src/app/features/event/event-edit.page.ts", lineNumber: 46 }); })();
function dateValue(value) {
    if (!value) {
        return null;
    }
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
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
