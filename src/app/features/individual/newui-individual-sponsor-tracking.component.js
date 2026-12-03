import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { SponsorshipTrackingComponent } from './sponsorship-tracking.component';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextBoxModule, UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@angular/forms";
import * as i3 from "@syncfusion/ej2-angular-inputs";
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 5);
    i0.ɵɵlistener("click", function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.load()); });
    i0.ɵɵtext(1, "Retry loading");
    i0.ɵɵelementEnd();
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 10);
    i0.ɵɵtext(1, "About Motivation is required.");
    i0.ɵɵelementEnd();
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelement(0, "img", 18);
    i0.ɵɵelementStart(1, "button", 19);
    i0.ɵɵlistener("keydown", function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_12_Template_button_keydown_1_listener($event) { return $event.stopPropagation(); })("click", function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_12_Template_button_click_1_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage()); });
    i0.ɵɵelement(2, "i", 20);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r1.preview(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !ctx_r1.loaded());
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-uploader", 21);
    i0.ɵɵlistener("selected", function NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_13_Template_ejs_uploader_selected_0_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.selectImage($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("autoUpload", false)("multiple", false)("enabled", ctx_r1.loaded() && !ctx_r1.busy())("maxFileSize", 10485760);
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_0_Template, 2, 0, "p", 9);
    i0.ɵɵconditionalCreate(1, NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_1_Template, 2, 1, "p", 10);
    i0.ɵɵconditionalCreate(2, NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_2_Template, 2, 0, "button", 11);
    i0.ɵɵelementStart(3, "form", 12);
    i0.ɵɵlistener("ngSubmit", function NewuiIndividualSponsorTrackingComponent_Conditional_13_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.save()); });
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "About Motivation ");
    i0.ɵɵelement(6, "ejs-textbox", 13);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(7, NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_7_Template, 2, 0, "small", 10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div")(9, "label");
    i0.ɵɵtext(10, "Motivation Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 14);
    i0.ɵɵconditionalCreate(12, NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_12_Template, 3, 2)(13, NewuiIndividualSponsorTrackingComponent_Conditional_13_Conditional_13_Template, 1, 4, "ejs-uploader", 15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 1)(15, "button", 16);
    i0.ɵɵtext(16, " Save ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "a", 17);
    i0.ɵɵtext(18, "Cancel");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r1.busy() ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.error() ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.loaded() && !ctx_r1.busy() ? 2 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r1.form);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true)("enabled", ctx_r1.loaded() && !ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.form.controls.bio.touched && ctx_r1.form.controls.bio.invalid ? 7 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r1.preview() ? 12 : 13);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", !ctx_r1.loaded() || ctx_r1.busy() || ctx_r1.form.invalid);
} }
function NewuiIndividualSponsorTrackingComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-sponsorship-tracking");
} }
export class NewuiIndividualSponsorTrackingComponent {
    sessions = inject(AuthSessionService);
    profiles = inject(MyAccountService);
    router = inject(Router);
    activeTab = signal('motivation', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    loaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loaded" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    preview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []));
    defaultBio = 'Giving to a nonprofit is a meaningful way to support a cause you care about—but inviting your friends to support it too multiplies that impact. When you give alone, you help meet a need. When you ask others to join you, you help build a community around a shared purpose. Collective generosity turns individual compassion into lasting change.';
    form = new FormBuilder().nonNullable.group({
        bio: [this.defaultBio, [Validators.required, Validators.pattern(/\S/)]],
    });
    image = null;
    imageRemoved = false;
    ngOnInit() { this.load(); }
    load() {
        const session = this.sessions.session();
        if (!session || this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        this.profiles.getProfile(session).subscribe({
            next: profile => {
                this.form.controls.bio.setValue(String(profile['bio'] || '').trim() || this.defaultBio);
                this.preview.set(String(profile['bio_image_url'] || '').trim());
                this.loaded.set(true);
                this.busy.set(false);
            },
            error: () => {
                this.error.set('Unable to load your motivation. Retry before making changes.');
                this.busy.set(false);
            },
        });
    }
    selectImage(event) {
        event.cancel = true;
        const file = event.filesData?.[0]?.rawFile;
        if (!(file instanceof File) || this.busy())
            return;
        if (!/^image\/(png|jpeg|gif|bmp)$/.test(file.type) || file.size > 10 * 1024 * 1024) {
            this.error.set('Choose a JPG, PNG, GIF or BMP image smaller than 10 MB.');
            return;
        }
        this.busy.set(true);
        this.error.set('');
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result || '');
            this.image = dataUrl.split(',')[1] || null;
            this.preview.set(dataUrl);
            this.imageRemoved = false;
            this.busy.set(false);
        };
        reader.onerror = () => {
            this.error.set('Unable to read this image. Please choose it again.');
            this.busy.set(false);
        };
        reader.readAsDataURL(file);
    }
    removeImage() {
        this.preview.set('');
        this.image = null;
        this.imageRemoved = true;
    }
    save() {
        this.form.markAllAsTouched();
        const session = this.sessions.session();
        if (!session || !this.loaded() || this.busy() || this.form.invalid)
            return;
        this.busy.set(true);
        this.error.set('');
        this.profiles.updateProfile(session, {
            bio: this.form.controls.bio.value,
            bio_image: this.image,
            delete_bio_image: this.imageRemoved,
        }).subscribe({
            next: response => {
                this.busy.set(false);
                if (!response || response['success'] === false || Number(response['Status'] ?? response['status']) >= 400 || response['errorMessage']) {
                    this.error.set('Unable to save your motivation. Your changes have been kept.');
                    return;
                }
                void this.router.navigate(['/individualdashboard']);
            },
            error: () => {
                this.busy.set(false);
                this.error.set('Unable to save your motivation. Your changes have been kept.');
            },
        });
    }
    static ɵfac = function NewuiIndividualSponsorTrackingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NewuiIndividualSponsorTrackingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NewuiIndividualSponsorTrackingComponent, selectors: [["app-individual-sponsor-tracking"]], decls: 15, vars: 7, consts: [["title", "Sponsor", "titleLight", "Tracking", "active", "sponsortracking", "heroImage", "/assets/individual-dashboard/donwload-QR.png"], [1, "individual-actions"], ["ejs-button", "", "routerLink", "/individualdashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], [1, "sponsor-motivation-layout"], ["aria-label", "Sponsor Tracking sections", 1, "sponsor-motivation-nav"], ["ejs-button", "", "type", "button", 3, "click"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", ""], ["src", "/assets/images/new-ui-image/help.png", "alt", ""], [1, "sponsor-motivation-content"], ["role", "status"], ["role", "alert"], ["ejs-button", "", "type", "button"], [1, "platform-panel", "sponsor-motivation-form", 3, "ngSubmit", "formGroup"], ["formControlName", "bio", "placeholder", "About Motivation", 3, "multiline", "enabled"], [1, "sponsor-motivation-image"], ["allowedExtensions", ".jpg,.jpeg,.png,.gif,.bmp", 3, "autoUpload", "multiple", "enabled", "maxFileSize"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", 3, "disabled"], ["ejs-button", "", "routerLink", "/individualdashboard", 1, "btn", "custom-btn", "pinkBtn"], ["alt", "Motivation Image", 3, "src"], ["ejs-button", "", "type", "button", "title", "Remove Motivation Image", "aria-label", "Remove Motivation Image", 1, "btn-apply", "deleteBtnList", "btn-trash-action", "platform-image-delete", 3, "keydown", "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["allowedExtensions", ".jpg,.jpeg,.png,.gif,.bmp", 3, "selected", "autoUpload", "multiple", "enabled", "maxFileSize"]], template: function NewuiIndividualSponsorTrackingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0)(1, "div", 1)(2, "a", 2);
            i0.ɵɵtext(3, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "div", 3)(5, "nav", 4)(6, "button", 5);
            i0.ɵɵlistener("click", function NewuiIndividualSponsorTrackingComponent_Template_button_click_6_listener() { return ctx.activeTab.set("motivation"); });
            i0.ɵɵelement(7, "img", 6);
            i0.ɵɵtext(8, " My Motivation ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "button", 5);
            i0.ɵɵlistener("click", function NewuiIndividualSponsorTrackingComponent_Template_button_click_9_listener() { return ctx.activeTab.set("campaigns"); });
            i0.ɵɵelement(10, "img", 7);
            i0.ɵɵtext(11, " Campaigns ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "section", 8);
            i0.ɵɵconditionalCreate(13, NewuiIndividualSponsorTrackingComponent_Conditional_13_Template, 19, 9)(14, NewuiIndividualSponsorTrackingComponent_Conditional_14_Template, 1, 0, "app-sponsorship-tracking");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵclassProp("active", ctx.activeTab() === "motivation");
            i0.ɵɵattribute("aria-current", ctx.activeTab() === "motivation" ? "page" : null);
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("active", ctx.activeTab() === "campaigns");
            i0.ɵɵattribute("aria-current", ctx.activeTab() === "campaigns" ? "page" : null);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.activeTab() === "motivation" ? 13 : 14);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, ReactiveFormsModule, i2.ɵNgNoValidate, i2.NgControlStatus, i2.NgControlStatusGroup, i2.FormGroupDirective, i2.FormControlName, TextBoxModule, i3.TextBoxComponent, UploaderModule, i3.UploaderComponent, IndividualFeatureShellComponent,
            RouterLink,
            SponsorshipTrackingComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NewuiIndividualSponsorTrackingComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-sponsor-tracking', imports: [
                    ButtonModule,
                    ReactiveFormsModule, TextBoxModule, UploaderModule,
                    IndividualFeatureShellComponent,
                    RouterLink,
                    SponsorshipTrackingComponent,
                ], template: "<app-individual-feature-shell\n  title=\"Sponsor\"\n  titleLight=\"Tracking\"\n  active=\"sponsortracking\"\n  heroImage=\"/assets/individual-dashboard/donwload-QR.png\"\n>\n  <div class=\"individual-actions\">\n    <a\n      ejs-button\n      routerLink=\"/individualdashboard\"\n      class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    >\n  </div>\n  <div class=\"sponsor-motivation-layout\">\n    <nav class=\"sponsor-motivation-nav\" aria-label=\"Sponsor Tracking sections\">\n      <button\n        ejs-button\n        type=\"button\"\n        [class.active]=\"activeTab() === 'motivation'\"\n        [attr.aria-current]=\"activeTab() === 'motivation' ? 'page' : null\"\n        (click)=\"activeTab.set('motivation')\"\n      >\n        <img src=\"/assets/images/new-ui-image/general-information.png\" alt=\"\" /> My Motivation\n      </button>\n      <button\n        ejs-button\n        type=\"button\"\n        [class.active]=\"activeTab() === 'campaigns'\"\n        [attr.aria-current]=\"activeTab() === 'campaigns' ? 'page' : null\"\n        (click)=\"activeTab.set('campaigns')\"\n      >\n        <img src=\"/assets/images/new-ui-image/help.png\" alt=\"\" /> Campaigns\n      </button>\n    </nav>\n    <section class=\"sponsor-motivation-content\">\n      @if (activeTab() === 'motivation') {\n        @if (busy()) {\n          <p role=\"status\">Please wait\u2026</p>\n        }\n        @if (error()) {\n          <p role=\"alert\">{{ error() }}</p>\n        }\n        @if (!loaded() && !busy()) {\n          <button ejs-button type=\"button\" (click)=\"load()\">Retry loading</button>\n        }\n        <form class=\"platform-panel sponsor-motivation-form\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n          <label\n            >About Motivation\n            <ejs-textbox\n              formControlName=\"bio\"\n              [multiline]=\"true\"\n              [enabled]=\"loaded() && !busy()\"\n              placeholder=\"About Motivation\"\n            />\n            @if (form.controls.bio.touched && form.controls.bio.invalid) {\n              <small role=\"alert\">About Motivation is required.</small>\n            }\n          </label>\n          <div>\n            <label>Motivation Image</label>\n            <div class=\"sponsor-motivation-image\">\n              @if (preview()) {\n                <img [src]=\"preview()\" alt=\"Motivation Image\" />\n                <button\n                  (keydown)=\"$event.stopPropagation()\"\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn-apply deleteBtnList btn-trash-action platform-image-delete\"\n                  title=\"Remove Motivation Image\"\n                  aria-label=\"Remove Motivation Image\"\n                  [disabled]=\"busy() || !loaded()\"\n                  (click)=\"$event.stopPropagation(); removeImage()\"\n                >\n                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                </button>\n              } @else {\n                <ejs-uploader\n                  [autoUpload]=\"false\"\n                  [multiple]=\"false\"\n                  [enabled]=\"loaded() && !busy()\"\n                  allowedExtensions=\".jpg,.jpeg,.png,.gif,.bmp\"\n                  [maxFileSize]=\"10485760\"\n                  (selected)=\"selectImage($event)\"\n                />\n              }\n            </div>\n          </div>\n          <div class=\"individual-actions\">\n            <button\n              ejs-button\n              type=\"submit\"\n              class=\"btn custom-btn greenBtn\"\n              [disabled]=\"!loaded() || busy() || form.invalid\"\n            >\n              Save\n            </button>\n            <a ejs-button routerLink=\"/individualdashboard\" class=\"btn custom-btn pinkBtn\"\n              >Cancel</a\n            >\n          </div>\n        </form>\n      } @else {\n        <app-sponsorship-tracking />\n      }\n    </section>\n  </div>\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NewuiIndividualSponsorTrackingComponent, { className: "NewuiIndividualSponsorTrackingComponent", filePath: "src/app/features/individual/newui-individual-sponsor-tracking.component.ts", lineNumber: 26 }); })();
