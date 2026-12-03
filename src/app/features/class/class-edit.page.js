import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { parseClassCalendarDate, buildClassSchedule, classCalendarDate, classDayName, monthlyRepeatOption, } from './class-schedule';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, CheckBoxModule, RadioButtonModule, SwitchModule, } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { ClassService, objectFromApi } from './class.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = ["selectFile"];
const _c1 = a0 => ({ "is-invalid": a0 });
const _c2 = a0 => ({ active: a0 });
function ClassEditPage_p_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 94);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function ClassEditPage_small_83_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 95);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function ClassEditPage_div_108_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 98);
    i0.ɵɵlistener("click", function ClassEditPage_div_108_button_4_Template_button_click_0_listener() { const day_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.toggleDay(day_r4)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const day_r4 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(2, _c2, ctx_r1.selectedDays().includes(day_r4)));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", day_r4.slice(0, 3), " ");
} }
function ClassEditPage_div_108_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 51)(1, "label", 52);
    i0.ɵɵtext(2, "Select Days");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 96);
    i0.ɵɵtemplate(4, ClassEditPage_div_108_button_4_Template, 2, 4, "button", 97);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r1.dayOptions);
} }
function ClassEditPage_div_109_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 51)(1, "label", 52);
    i0.ɵɵtext(2, "Monthly Repeat");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 99);
    i0.ɵɵelement(4, "ejs-radiobutton", 100);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(5, "ejs-radiobutton", 101);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(6, "ejs-radiobutton", 102);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(7, "ejs-radiobutton", 103);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
} }
function ClassEditPage_div_110_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 56)(1, "label", 52);
    i0.ɵɵtext(2, "Recurring End Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-datepicker", 104);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("strictMode", true);
    i0.ɵɵcontrol();
} }
function ClassEditPage_div_111_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 56)(1, "label", 52);
    i0.ɵɵtext(2, "Interval");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-numerictextbox", 105);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 1)("decimals", 0);
    i0.ɵɵcontrol();
} }
function ClassEditPage_small_128_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 95);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function ClassEditPage_img_138_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 106);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function ClassEditPage_ng_template_139_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 107);
} }
function ClassEditPage_button_141_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 108);
    i0.ɵɵlistener("keydown", function ClassEditPage_button_141_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function ClassEditPage_button_141_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 109);
    i0.ɵɵelementEnd();
} }
function ClassEditPage_div_156_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 76)(1, "label", 77);
    i0.ɵɵtext(2, "Transportation Pick Up Notification Required");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 110);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
export class ClassEditPage {
    selectFile;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    classService = inject(ClassService);
    campaignService = inject(CampaignService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    campaigns = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaigns" }] : /* istanbul ignore next */ []));
    selectedDays = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedDays" }] : /* istanbul ignore next */ []));
    previewUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    campaignFields = { text: 'name', value: 'campaign_id' };
    recurrenceFields = { text: 'name', value: 'value' };
    recurrenceOptions = [
        { name: "Don't Repeat", value: 'onetime' },
        { name: 'Daily', value: 'daily' },
        { name: 'Weekly', value: 'weekly' },
        { name: 'Monthly', value: 'monthly' },
    ];
    dayOptions = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
    ];
    classId = '';
    loadedClass = {};
    uploadedImage = '';
    deleteImage = false;
    classForm = this.fb.nonNullable.group({
        name: ['', Validators.required],
        campaign_id: [''],
        start_date: [null],
        class_start_time: [null],
        class_end_date: [null],
        class_end_time: [null],
        recurrence: ['onetime'],
        repeat_option: ['repeat_1'],
        recurring_end_datetime: [null],
        interval: [1],
        video_url: [''],
        instructor: [''],
        max_capacity: [1, [Validators.required, Validators.min(1)]],
        price: [0.01, [Validators.required, Validators.min(0.01)]],
        description: ['', Validators.required],
        image_url: [''],
        open: [false],
        required_additional_info: [false],
        required_transportation_info: [false],
        location_name: [''],
        street_1: [''],
        street_2: [''],
        state: [''],
        city: [''],
        postal_code: [''],
    });
    ngOnInit() {
        this.classId = stringValue(this.route.snapshot.paramMap.get('classid'));
        this.loadCampaigns();
        if (this.classId) {
            this.loadClass();
        }
    }
    toggleDay(day) {
        const current = this.selectedDays();
        this.selectedDays.set(current.includes(day) ? current.filter((value) => value !== day) : [...current, day]);
    }
    clickUpload(file) {
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result ?? '');
            this.previewUrl.set(result);
            this.uploadedImage = result.includes(',') ? result.split(',')[1] : result;
            this.deleteImage = false;
        };
        reader.readAsDataURL(file);
    }
    removeImage(event) {
        event.stopPropagation();
        this.previewUrl.set('');
        this.uploadedImage = '';
        this.deleteImage = true;
        this.classForm.controls.image_url.setValue('');
        this.selectFile?.clear();
    }
    showFieldError(name) {
        const control = this.classForm.controls[name];
        return control.invalid && (control.dirty || control.touched);
    }
    saveClass() {
        if (this.saving())
            return;
        if (this.classForm.invalid) {
            this.classForm.markAllAsTouched();
            this.setStatus('Complete the required class fields before saving.', 'error');
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        const form = this.classForm.getRawValue();
        const payload = {
            ...(this.classId ? { class_id: this.classId } : {}),
            ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
                ? { owner_account_id: organizationId }
                : {}),
            class: {
                account_id: organizationId,
                campaign_id: form.campaign_id,
                name: form.name.trim(),
                description: form.description.trim(),
                base64_image: this.uploadedImage || null,
                image_url: form.image_url || null,
                delete_image: this.deleteImage,
                video_url: form.video_url.trim(),
                instructor: form.instructor.trim(),
                location_name: form.location_name.trim(),
                location: {
                    street_1: form.street_1.trim(),
                    street_2: form.street_2.trim() || null,
                    state: form.state.trim(),
                    city: form.city.trim(),
                    postal_code: form.postal_code.trim(),
                },
                max_capacity: Number(form.max_capacity || 1),
                price: Number(form.price || 0),
                start_date: toApiDate(form.start_date),
                class_start_time: toApiTime(form.class_start_time),
                end_date: toApiDate(form.class_end_date || form.start_date),
                class_end_time: toApiTime(form.class_end_time),
                schedule: this.recurrencePayload(form),
                open: form.open,
                require_additional_info: form.required_additional_info,
                require_transportation_service: form.required_transportation_info,
                transportation_service_ids: this.loadedClass.transportation_service_ids ?? [],
                transportation_notification_offset: this.loadedClass.transportation_notification_offset ?? 0,
                staff_id: this.loadedClass.staff_id ?? '',
                disclaimer: this.loadedClass.disclaimer ?? '',
            },
        };
        this.saving.set(true);
        const request = this.classId
            ? this.classService.updateOrganizationClass(organizationId, this.classId, payload)
            : this.classService.saveOrganizationClass(organizationId, payload);
        request.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus(this.classId ? 'Class updated.' : 'Class created.', 'success');
                void this.router.navigate(['/class']);
            },
            error: () => {
                this.saving.set(false);
                this.setStatus('Unable to save class.', 'error');
            },
        });
    }
    recurrencePayload(form) {
        return {
            ...buildClassSchedule(form.recurrence, Number(form.interval || 1), form.start_date, form.repeat_option, this.selectedDays(), form.recurring_end_datetime),
        };
    }
    loadClass() {
        const organizationId = this.organizationId();
        if (!organizationId || !this.classId)
            return;
        this.classService.getOrganizationClassDetails(organizationId, this.classId).subscribe({
            next: (response) => {
                const row = objectFromApi(response, 'class', 'classData');
                this.loadedClass = row;
                this.selectedDays.set((row.schedule?.by_day ?? []).map(classDayName).filter(Boolean));
                this.classForm.patchValue({
                    name: stringValue(row.name),
                    campaign_id: stringValue(row.campaign_id),
                    start_date: parseClassCalendarDate(row.start_date),
                    class_start_time: parseDate(row.class_start_time),
                    class_end_date: parseClassCalendarDate(row.end_date ?? row.class_end_date),
                    class_end_time: parseDate(row.class_end_time),
                    recurrence: row.schedule?.frequency || stringValue(row.recurrence) || 'onetime',
                    interval: row.schedule?.interval ?? 1,
                    repeat_option: monthlyRepeatOption(row.schedule ?? {}),
                    recurring_end_datetime: parseClassCalendarDate(row.schedule?.recurring_end_datetime),
                    video_url: stringValue(row.video_url),
                    instructor: stringValue(row.instructor),
                    max_capacity: Number(row.max_capacity || 1),
                    price: Number(row.price || 0.01),
                    description: stringValue(row.description),
                    image_url: stringValue(row.image_url ?? row.image_uri),
                    open: Boolean(row.open),
                    required_additional_info: Boolean(row.require_additional_info ?? row.required_additional_info),
                    required_transportation_info: Boolean(row.require_transportation_service ?? row.required_transportation_info),
                    location_name: stringValue(row.location_name),
                    street_1: stringValue(row.location?.street_1),
                    street_2: stringValue(row.location?.street_2),
                    state: stringValue(row.location?.state),
                    city: stringValue(row.location?.city),
                    postal_code: stringValue(row.location?.postal_code),
                });
                this.previewUrl.set(stringValue(row.image_url ?? row.image_uri));
            },
            error: () => this.setStatus('Unable to load class details.', 'error'),
        });
    }
    loadCampaigns() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.campaignService.getCampaigns(organizationId).subscribe({
            next: (campaigns) => this.campaigns.set(campaigns),
            error: () => this.setStatus('Unable to load campaigns.', 'error'),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(message, type) {
        this.statusMessage.set(message);
        this.statusType.set(type);
    }
    static ɵfac = function ClassEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassEditPage, selectors: [["app-class-edit-page"]], viewQuery: function ClassEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 191, vars: 41, consts: [["uploadPrompt", ""], ["selectFile", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "class-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/class"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "class-guide-image"], ["module", "class"], [1, "terms-sections-list", "pb-0", "pt-4"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/class", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], [1, "terms-sections-list", "pt-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Class sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "class-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/enrollment", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/enrol.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/orders", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/transportation-service", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/tranf-service.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/scheduled-pickups", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/product-inventory.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active", "px-lg-3", "px-md-3", "px-sm-0", "px-0"], [1, "profile-settings"], [1, "tabel-data", "table-preview-box", "class-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0", "channel-information-form-row"], [1, "platform-information-grid", "channel-information-grid"], ["aria-label", "Class Details", 1, "platform-information-section", "platform-information-details"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "campaign_id", "placeholder", "Select Campaign", "popupHeight", "300px", 3, "fields", "dataSource", "zIndex", "allowFiltering"], [1, "form-group", "mb-2", "col-sm-6"], ["formControlName", "start_date", "placeholder", "Select Start Date", 3, "strictMode"], ["formControlName", "class_start_time", "placeholder", "Select Start Time", 3, "step"], ["formControlName", "class_end_date", "placeholder", "Select End Date", 3, "strictMode"], ["formControlName", "class_end_time", "placeholder", "Select End Time", 3, "step"], ["formControlName", "recurrence", "placeholder", "Select Recurrence", "popupHeight", "300px", 3, "fields", "dataSource", "zIndex", "allowFiltering"], ["class", "form-group mb-2 col-sm-12", 4, "ngIf"], ["class", "form-group mb-2 col-sm-6", 4, "ngIf"], ["formControlName", "instructor", "placeholder", "Instructor"], ["formControlName", "max_capacity", "format", "###", "placeholder", "Maximum Capacity", 3, "min", "decimals"], ["formControlName", "price", "format", "c2", "placeholder", "Price", 3, "min", "decimals"], [1, "form-group", "mb-2", "col-sm-12", "platform-information-description"], ["cssClass", "class-description-input", "formControlName", "description", "placeholder", "Description", 3, "multiline", "ngClass"], [1, "platform-information-column"], ["aria-label", "Media & Visibility", 1, "platform-information-section"], [1, "store-logo-box", "store-upload-box", "position-relative", "text-center", "class-upload-box", 3, "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Logo", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["formControlName", "video_url", "placeholder", "Paste your YouTube video link"], [1, "form-group", "mb-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "open"], ["formControlName", "required_additional_info"], ["class", "form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between", 4, "ngIf"], ["aria-label", "Location", 1, "platform-information-section"], ["formControlName", "location_name", "placeholder", "Location Name"], ["formControlName", "street_1", "placeholder", "Address Line 1"], ["formControlName", "street_2", "placeholder", "Address Line 2"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field"], ["formControlName", "state", "placeholder", "State"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field", "address-locality-field--city"], ["formControlName", "city", "placeholder", "City"], ["formControlName", "postal_code", "placeholder", "Zip Code"], ["source", "class", 3, "hidden", "enabled", "moduleId"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/class", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"], [1, "class-day-selector"], ["ejs-button", "", "type", "button", "class", "class-day-button", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "class-day-button", 3, "click", "ngClass"], [1, "class-radio-stack"], ["label", "Repeat on this day of the month", "name", "repeat_option", "value", "repeat_1", "formControlName", "repeat_option"], ["label", "Repeat on this weekday position", "name", "repeat_option", "value", "repeat_2", "formControlName", "repeat_option"], ["label", "Repeat on last weekday of month", "name", "repeat_option", "value", "repeat_3", "formControlName", "repeat_option"], ["label", "Repeat on last day of month", "name", "repeat_option", "value", "repeat_4", "formControlName", "repeat_option"], ["formControlName", "recurring_end_datetime", "placeholder", "Select End Date", 3, "strictMode"], ["formControlName", "interval", "format", "###", "placeholder", "Interval", 3, "min", "decimals"], ["alt", "Logo", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["formControlName", "required_transportation_info"]], template: function ClassEditPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7)(7, "h1", 8);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 9);
            i0.ɵɵtext(10, "Class");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 10)(12, "ol", 11)(13, "li", 12)(14, "a", 13);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 12)(17, "a", 14);
            i0.ɵɵtext(18, "Class Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 15);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 6)(22, "div", 16)(23, "div", 17);
            i0.ɵɵelement(24, "img", 18)(25, "app-module-guide", 19);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 20)(27, "article", 21)(28, "div", 22)(29, "div", 23)(30, "div", 24)(31, "a", 25);
            i0.ɵɵtext(32, "Go Back");
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(33, "section", 26)(34, "article", 21);
            i0.ɵɵtemplate(35, ClassEditPage_p_35_Template, 2, 2, "p", 27);
            i0.ɵɵelementStart(36, "div", 28)(37, "aside", 29)(38, "div", 30);
            i0.ɵɵtext(39, "Class");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "button", 31);
            i0.ɵɵelement(41, "img", 32);
            i0.ɵɵelementStart(42, "span");
            i0.ɵɵtext(43, "Classes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "button", 33);
            i0.ɵɵelement(45, "img", 34);
            i0.ɵɵelementStart(46, "span");
            i0.ɵɵtext(47, "Enrollment");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "div", 30);
            i0.ɵɵtext(49, "Sales");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "button", 35);
            i0.ɵɵelement(51, "img", 36);
            i0.ɵɵelementStart(52, "span");
            i0.ɵɵtext(53, "Orders");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(54, "button", 37);
            i0.ɵɵelement(55, "img", 38);
            i0.ɵɵelementStart(56, "span");
            i0.ɵɵtext(57, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(58, "div", 30);
            i0.ɵɵtext(59, "Transportation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "button", 39);
            i0.ɵɵelement(61, "img", 40);
            i0.ɵɵelementStart(62, "span");
            i0.ɵɵtext(63, "Transportation Service");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "button", 41);
            i0.ɵɵelement(65, "img", 42);
            i0.ɵɵelementStart(66, "span");
            i0.ɵɵtext(67, "Scheduled Pickups");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(68, "section", 43)(69, "section", 44)(70, "div", 45)(71, "div", 46)(72, "form", 47)(73, "div", 48)(74, "div", 49)(75, "section", 50)(76, "h2");
            i0.ɵɵtext(77, "Class Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "div", 5)(79, "div", 51)(80, "label", 52);
            i0.ɵɵtext(81, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(82, "ejs-textbox", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(83, ClassEditPage_small_83_Template, 2, 0, "small", 54);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "div", 51)(85, "label", 52);
            i0.ɵɵtext(86, "Campaign Association");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(87, "ejs-dropdownlist", 55);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "div", 56)(89, "label", 52);
            i0.ɵɵtext(90, "Start Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(91, "ejs-datepicker", 57);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "div", 56)(93, "label", 52);
            i0.ɵɵtext(94, "Start Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(95, "ejs-timepicker", 58);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(96, "div", 56)(97, "label", 52);
            i0.ɵɵtext(98, "End Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(99, "ejs-datepicker", 59);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "div", 56)(101, "label", 52);
            i0.ɵɵtext(102, "End Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(103, "ejs-timepicker", 60);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(104, "div", 51)(105, "label", 52);
            i0.ɵɵtext(106, "Recurrence");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(107, "ejs-dropdownlist", 61);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(108, ClassEditPage_div_108_Template, 5, 1, "div", 62)(109, ClassEditPage_div_109_Template, 8, 0, "div", 62)(110, ClassEditPage_div_110_Template, 4, 1, "div", 63)(111, ClassEditPage_div_111_Template, 4, 2, "div", 63);
            i0.ɵɵelementStart(112, "div", 51)(113, "label", 52);
            i0.ɵɵtext(114, "Instructor");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(115, "ejs-textbox", 64);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(116, "div", 51)(117, "label", 52);
            i0.ɵɵtext(118, "Maximum Capacity");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(119, "ejs-numerictextbox", 65);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(120, "div", 51)(121, "label", 52);
            i0.ɵɵtext(122, "Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(123, "ejs-numerictextbox", 66);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(124, "div", 67)(125, "label", 52);
            i0.ɵɵtext(126, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(127, "ejs-textbox", 68);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(128, ClassEditPage_small_128_Template, 2, 0, "small", 54);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(129, "div", 69)(130, "section", 70)(131, "h2");
            i0.ɵɵtext(132, "Media & Visibility");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(133, "div", 5)(134, "div", 51)(135, "label", 52);
            i0.ɵɵtext(136, "Logo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(137, "div", 71);
            i0.ɵɵlistener("click", function ClassEditPage_Template_div_click_137_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r5 = i0.ɵɵreference(143); return i0.ɵɵresetView(selectFile_r5.click()); });
            i0.ɵɵtemplate(138, ClassEditPage_img_138_Template, 1, 1, "img", 72)(139, ClassEditPage_ng_template_139_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(141, ClassEditPage_button_141_Template, 2, 0, "button", 73);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(142, "app-file-picker", 74, 1);
            i0.ɵɵlistener("selected", function ClassEditPage_Template_app_file_picker_selected_142_listener($event) { return ctx.clickUpload($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(144, "div", 51)(145, "label", 52);
            i0.ɵɵtext(146, "Video Link");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(147, "ejs-textbox", 75);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(148, "div", 76)(149, "label", 77);
            i0.ɵɵtext(150, "Make available on Web Page");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(151, "ejs-switch", 78);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(152, "div", 76)(153, "label", 77);
            i0.ɵɵtext(154, "Additional Information Required");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(155, "ejs-switch", 79);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(156, ClassEditPage_div_156_Template, 4, 0, "div", 80);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(157, "section", 81)(158, "h2");
            i0.ɵɵtext(159, "Location");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(160, "div", 5)(161, "div", 51)(162, "label", 52);
            i0.ɵɵtext(163, "Location Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(164, "ejs-textbox", 82);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(165, "div", 51)(166, "label", 52);
            i0.ɵɵtext(167, "Address Line 1");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(168, "ejs-textbox", 83);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(169, "div", 51)(170, "label", 52);
            i0.ɵɵtext(171, "Address Line 2");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(172, "ejs-textbox", 84);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(173, "div", 85)(174, "label", 52);
            i0.ɵɵtext(175, "State");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(176, "ejs-textbox", 86);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(177, "div", 87)(178, "label", 52);
            i0.ɵɵtext(179, "City");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(180, "ejs-textbox", 88);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(181, "div", 85)(182, "label", 52);
            i0.ɵɵtext(183, "Zip Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(184, "ejs-textbox", 89);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelement(185, "app-registration-additional-info", 90);
            i0.ɵɵelementStart(186, "div", 91)(187, "button", 92);
            i0.ɵɵlistener("click", function ClassEditPage_Template_button_click_187_listener() { return ctx.saveClass(); });
            i0.ɵɵtext(188, " Save Class ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(189, "button", 93);
            i0.ɵɵtext(190, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()();
        } if (rf & 2) {
            const uploadPrompt_r7 = i0.ɵɵreference(140);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.classId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.classId ? "Edit Class" : "Add Class", " ");
            i0.ɵɵadvance(15);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(36);
            i0.ɵɵproperty("formGroup", ctx.classForm);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(37, _c1, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("fields", ctx.campaignFields)("dataSource", ctx.campaigns())("zIndex", 1100)("allowFiltering", true);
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
            i0.ɵɵproperty("fields", ctx.recurrenceFields)("dataSource", ctx.recurrenceOptions)("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.classForm.controls.recurrence.value === "weekly" || ctx.classForm.controls.recurrence.value === "daily");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.classForm.controls.recurrence.value === "monthly");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.classForm.controls.recurrence.value !== "onetime");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.classForm.controls.recurrence.value !== "onetime");
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 1)("decimals", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0.01)("decimals", 2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(39, _c1, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("ngIf", ctx.previewUrl())("ngIfElse", uploadPrompt_r7);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.previewUrl());
            i0.ɵɵadvance(6);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.classForm.controls.required_additional_info.value);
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
            i0.ɵɵproperty("hidden", !ctx.classForm.controls.required_additional_info.value)("enabled", ctx.classForm.controls.required_additional_info.value)("moduleId", ctx.classId);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [RegistrationAdditionalInfoComponent,
            ModuleGuideComponent,
            AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i1.ButtonComponent, CheckBoxModule,
            DatePickerModule, i2.DatePickerComponent, DropDownListModule, i3.DropDownListComponent, NgClass,
            NgFor,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, RadioButtonModule, i1.RadioButtonComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent, TimePickerModule, i2.TimePickerComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassEditPage, [{
        type: Component,
        args: [{ selector: 'app-class-edit-page', imports: [
                    RegistrationAdditionalInfoComponent,
                    ModuleGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    CheckBoxModule,
                    DatePickerModule,
                    DropDownListModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NumericTextBoxModule,
                    RadioButtonModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                    TimePickerModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page class-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ classId ? 'Edit' : 'Add' }}\n              <span class=\"light-text\">Class</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/class\">Class Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ classId ? 'Edit Class' : 'Add Class' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/images/new-ui-image/time-management.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image class-guide-image\"\n              />\n              <app-module-guide module=\"class\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pb-0 pt-4\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/class\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              >Go Back</a\n            >\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu class-sidebar\"\n          aria-label=\"Class sections\"\n        >\n          <div class=\"web-menu-section-heading\">Class</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item active\">\n            <img\n              src=\"/assets/images/new-ui-image/time-management.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Classes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/enrollment\"\n          >\n            <img src=\"/assets/images/new-ui-image/enrol.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Enrollment</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/orders\"\n          >\n            <img src=\"/assets/images/new-ui-image/new-order.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Orders</span\n            >\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Transportation</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/transportation-service\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/tranf-service.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Transportation Service</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/scheduled-pickups\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/product-inventory.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Scheduled Pickups</span>\n          </button>\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active px-lg-3 px-md-3 px-sm-0 px-0\">\n            <div class=\"profile-settings\">\n              <div class=\"tabel-data table-preview-box class-form-card\" [formGroup]=\"classForm\">\n                <form class=\"edit-store-form-update\">\n                  <div class=\"form-row row w-100 m-0 channel-information-form-row\">\n                    <div class=\"platform-information-grid channel-information-grid\">\n                      <section\n                        class=\"platform-information-section platform-information-details\"\n                        aria-label=\"Class Details\"\n                      >\n                        <h2>Class Details</h2>\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Name</label>\n                            <ejs-textbox\n                              formControlName=\"name\"\n                              placeholder=\"Name\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                              >Name is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Campaign Association</label>\n                            <ejs-dropdownlist\n                              [fields]=\"campaignFields\"\n                              [dataSource]=\"campaigns()\"\n                              formControlName=\"campaign_id\"\n                              placeholder=\"Select Campaign\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [allowFiltering]=\"true\"\n                            ></ejs-dropdownlist>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Start Date</label>\n                            <ejs-datepicker\n                              formControlName=\"start_date\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select Start Date\"\n                            ></ejs-datepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Start Time</label>\n                            <ejs-timepicker\n                              formControlName=\"class_start_time\"\n                              placeholder=\"Select Start Time\"\n                              [step]=\"15\"\n                            ></ejs-timepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">End Date</label>\n                            <ejs-datepicker\n                              formControlName=\"class_end_date\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select End Date\"\n                            ></ejs-datepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">End Time</label>\n                            <ejs-timepicker\n                              formControlName=\"class_end_time\"\n                              placeholder=\"Select End Time\"\n                              [step]=\"15\"\n                            ></ejs-timepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Recurrence</label>\n                            <ejs-dropdownlist\n                              [fields]=\"recurrenceFields\"\n                              [dataSource]=\"recurrenceOptions\"\n                              formControlName=\"recurrence\"\n                              placeholder=\"Select Recurrence\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [allowFiltering]=\"true\"\n                            ></ejs-dropdownlist>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-12\"\n                            *ngIf=\"\n                              classForm.controls.recurrence.value === 'weekly' ||\n                              classForm.controls.recurrence.value === 'daily'\n                            \"\n                          >\n                            <label class=\"form-lable-update\">Select Days</label>\n                            <div class=\"class-day-selector\">\n                              <button\n                                ejs-button\n                                *ngFor=\"let day of dayOptions\"\n                                type=\"button\"\n                                class=\"class-day-button\"\n                                [ngClass]=\"{ active: selectedDays().includes(day) }\"\n                                (click)=\"toggleDay(day)\"\n                              >\n                                {{ day.slice(0, 3) }}\n                              </button>\n                            </div>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-12\"\n                            *ngIf=\"classForm.controls.recurrence.value === 'monthly'\"\n                          >\n                            <label class=\"form-lable-update\">Monthly Repeat</label>\n                            <div class=\"class-radio-stack\">\n                              <ejs-radiobutton\n                                label=\"Repeat on this day of the month\"\n                                name=\"repeat_option\"\n                                value=\"repeat_1\"\n                                formControlName=\"repeat_option\"\n                              ></ejs-radiobutton>\n                              <ejs-radiobutton\n                                label=\"Repeat on this weekday position\"\n                                name=\"repeat_option\"\n                                value=\"repeat_2\"\n                                formControlName=\"repeat_option\"\n                              ></ejs-radiobutton>\n                              <ejs-radiobutton\n                                label=\"Repeat on last weekday of month\"\n                                name=\"repeat_option\"\n                                value=\"repeat_3\"\n                                formControlName=\"repeat_option\"\n                              ></ejs-radiobutton>\n                              <ejs-radiobutton\n                                label=\"Repeat on last day of month\"\n                                name=\"repeat_option\"\n                                value=\"repeat_4\"\n                                formControlName=\"repeat_option\"\n                              ></ejs-radiobutton>\n                            </div>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-6\"\n                            *ngIf=\"classForm.controls.recurrence.value !== 'onetime'\"\n                          >\n                            <label class=\"form-lable-update\">Recurring End Date</label>\n                            <ejs-datepicker\n                              formControlName=\"recurring_end_datetime\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select End Date\"\n                            ></ejs-datepicker>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-6\"\n                            *ngIf=\"classForm.controls.recurrence.value !== 'onetime'\"\n                          >\n                            <label class=\"form-lable-update\">Interval</label>\n                            <ejs-numerictextbox\n                              formControlName=\"interval\"\n                              [min]=\"1\"\n                              [decimals]=\"0\"\n                              format=\"###\"\n                              placeholder=\"Interval\"\n                            ></ejs-numerictextbox>\n                          </div>\n\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Instructor</label>\n                            <ejs-textbox\n                              formControlName=\"instructor\"\n                              placeholder=\"Instructor\"\n                            ></ejs-textbox>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Maximum Capacity</label>\n                            <ejs-numerictextbox\n                              formControlName=\"max_capacity\"\n                              [min]=\"1\"\n                              [decimals]=\"0\"\n                              format=\"###\"\n                              placeholder=\"Maximum Capacity\"\n                            ></ejs-numerictextbox>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Price</label>\n                            <ejs-numerictextbox\n                              formControlName=\"price\"\n                              [min]=\"0.01\"\n                              [decimals]=\"2\"\n                              format=\"c2\"\n                              placeholder=\"Price\"\n                            ></ejs-numerictextbox>\n                          </div>\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12 platform-information-description\">\n                          <label class=\"form-lable-update\">Description</label>\n                          <ejs-textbox\n                            cssClass=\"class-description-input\"\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            placeholder=\"Description\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description is required</small\n                          >\n                        </div>\n                      </section>\n                      <div class=\"platform-information-column\">\n                        <section\n                          class=\"platform-information-section\"\n                          aria-label=\"Media &amp; Visibility\"\n                        >\n                          <h2>Media &amp; Visibility</h2>\n                          <div class=\"row\">\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Logo</label>\n                              <div\n                                class=\"store-logo-box store-upload-box position-relative text-center class-upload-box\"\n                                (click)=\"selectFile.click()\"\n                              >\n                                <img\n                                  *ngIf=\"previewUrl(); else uploadPrompt\"\n                                  [src]=\"previewUrl()\"\n                                  class=\"img-fluid uploadFileImgStoreLogo\"\n                                  alt=\"Logo\"\n                                />\n                                <ng-template #uploadPrompt>\n                                  <img\n                                    src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                                    class=\"img-fluid uploadFileImgStoreLogo\"\n                                    alt=\"\"\n                                    aria-hidden=\"true\"\n                                  />\n                                </ng-template>\n                                <button\n                                  (keydown)=\"$event.stopPropagation()\"\n                                  aria-label=\"Delete image\"\n                                  ejs-button\n                                  *ngIf=\"previewUrl()\"\n                                  type=\"button\"\n                                  class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                                  title=\"Remove image\"\n                                  (click)=\"$event.stopPropagation(); removeImage($event)\"\n                                >\n                                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                                </button>\n                              </div>\n                              <app-file-picker\n                                #selectFile\n                                accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                                hidden\n                                (selected)=\"clickUpload($event)\"\n                              ></app-file-picker>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Video Link</label>\n                              <ejs-textbox\n                                formControlName=\"video_url\"\n                                placeholder=\"Paste your YouTube video link\"\n                              ></ejs-textbox>\n                            </div>\n\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Make available on Web Page</label\n                              >\n                              <ejs-switch formControlName=\"open\"></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Additional Information Required</label\n                              >\n                              <ejs-switch formControlName=\"required_additional_info\"></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                              *ngIf=\"classForm.controls.required_additional_info.value\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Transportation Pick Up Notification Required</label\n                              >\n                              <ejs-switch\n                                formControlName=\"required_transportation_info\"\n                              ></ejs-switch>\n                            </div>\n                          </div>\n                        </section>\n                        <section class=\"platform-information-section\" aria-label=\"Location\">\n                          <h2>Location</h2>\n                          <div class=\"row\">\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Location Name</label>\n                              <ejs-textbox\n                                formControlName=\"location_name\"\n                                placeholder=\"Location Name\"\n                              ></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Address Line 1</label>\n                              <ejs-textbox\n                                formControlName=\"street_1\"\n                                placeholder=\"Address Line 1\"\n                              ></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Address Line 2</label>\n                              <ejs-textbox\n                                formControlName=\"street_2\"\n                                placeholder=\"Address Line 2\"\n                              ></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                              <label class=\"form-lable-update\">State</label>\n                              <ejs-textbox\n                                formControlName=\"state\"\n                                placeholder=\"State\"\n                              ></ejs-textbox>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-4 address-locality-field address-locality-field--city\"\n                            >\n                              <label class=\"form-lable-update\">City</label>\n                              <ejs-textbox formControlName=\"city\" placeholder=\"City\"></ejs-textbox>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                              <label class=\"form-lable-update\">Zip Code</label>\n                              <ejs-textbox\n                                formControlName=\"postal_code\"\n                                placeholder=\"Zip Code\"\n                              ></ejs-textbox>\n                            </div>\n                          </div>\n                        </section>\n                      </div>\n                    </div>\n\n                    <app-registration-additional-info\n                      [hidden]=\"!classForm.controls.required_additional_info.value\"\n                      [enabled]=\"classForm.controls.required_additional_info.value\"\n                      source=\"class\"\n                      [moduleId]=\"classId\"\n                    />\n                    <div\n                      class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2 me-2\"\n                        [disabled]=\"saving()\"\n                        (click)=\"saveClass()\"\n                      >\n                        Save Class\n                      </button>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn pinkBtn py-2\"\n                        routerLink=\"/class\"\n                      >\n                        Cancel\n                      </button>\n                    </div>\n                  </div>\n                </form>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassEditPage, { className: "ClassEditPage", filePath: "src/app/features/class/class-edit.page.ts", lineNumber: 55 }); })();
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
function parseDate(value) {
    if (!value)
        return null;
    const date = value instanceof Date ? value : new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
function toApiDate(value) {
    if (!value)
        return null;
    const date = value instanceof Date ? value : new Date(value);
    return classCalendarDate(date);
}
function toApiTime(value) {
    if (!value)
        return null;
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime()))
        return null;
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:00.000Z`;
}
