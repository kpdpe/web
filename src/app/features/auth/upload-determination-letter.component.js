import { Component, DestroyRef, inject, signal, ViewChild } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { filter, finalize, takeUntil } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { MyAccountService } from '../my-account/my-account.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function UploadDeterminationLetterComponent_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 10);
    i0.ɵɵelement(1, "img", 16);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 17);
    i0.ɵɵlistener("click", function UploadDeterminationLetterComponent_Conditional_21_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.removeFile()); });
    i0.ɵɵtext(5, " Remove letter ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r1.preview(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.filename());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.isUploading());
} }
function UploadDeterminationLetterComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-file-picker", 18);
    i0.ɵɵlistener("selected", function UploadDeterminationLetterComponent_Conditional_22_Template_app_file_picker_selected_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.selectFile($event)); });
    i0.ɵɵelementEnd();
} }
function UploadDeterminationLetterComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1, "Reading letter image\u2026");
    i0.ɵɵelementEnd();
} }
function UploadDeterminationLetterComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1, "Uploading determination letter\u2026");
    i0.ɵɵelementEnd();
} }
function UploadDeterminationLetterComponent_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage());
} }
export class UploadDeterminationLetterComponent {
    accounts = inject(MyAccountService);
    sessions = inject(AuthSessionService);
    sessionChanges = toObservable(this.sessions.session);
    destroyRef = inject(DestroyRef);
    route = inject(ActivatedRoute);
    router = inject(Router);
    reader = null;
    image = '';
    selectionVersion = 0;
    fileOwner = null;
    picker;
    preview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []));
    filename = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filename" }] : /* istanbul ignore next */ []));
    isReading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isReading" }] : /* istanbul ignore next */ []));
    isUploading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isUploading" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.sessionChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((session) => {
            if (this.fileOwner && !this.isCurrentSession(this.fileOwner, session))
                this.removeFile();
        });
    }
    ngOnDestroy() {
        this.reader?.abort();
    }
    selectFile(file) {
        if (this.isUploading())
            return;
        this.removeFile();
        const session = this.sessions.session();
        if (!session || session.accountType !== 'organization') {
            this.errorMessage.set('Sign in as the nonprofit organization to upload its letter.');
            return;
        }
        if (!/\.(jpe?g|png)$/i.test(file.name) ||
            !['image/jpeg', 'image/png'].includes(file.type) ||
            file.size === 0) {
            this.errorMessage.set('Choose a nonempty JPG or PNG image of your determination letter.');
            return;
        }
        const version = this.selectionVersion;
        this.fileOwner = session;
        this.isReading.set(true);
        const reader = new FileReader();
        this.reader = reader;
        reader.onload = () => {
            if (version !== this.selectionVersion || !this.isCurrentSession(session))
                return;
            const result = typeof reader.result === 'string' ? reader.result : '';
            const match = result.match(/^data:image\/(?:jpeg|png);base64,(.+)$/);
            this.isReading.set(false);
            if (!match) {
                this.errorMessage.set('Unable to read the letter image. Please choose it again.');
                return;
            }
            this.image = match[1];
            this.preview.set(result);
            this.filename.set(file.name);
        };
        reader.onerror = () => {
            if (version !== this.selectionVersion)
                return;
            this.isReading.set(false);
            this.errorMessage.set('Unable to read the letter image. Please choose it again.');
        };
        reader.readAsDataURL(file);
    }
    removeFile() {
        this.selectionVersion++;
        this.reader?.abort();
        this.reader = null;
        this.image = '';
        this.fileOwner = null;
        this.preview.set('');
        this.filename.set('');
        this.isReading.set(false);
        this.errorMessage.set('');
        this.picker?.clear();
    }
    upload() {
        if (this.isUploading() || this.isReading())
            return;
        const session = this.sessions.session();
        if (!this.image && !this.fileOwner) {
            this.errorMessage.set('Letter image is required.');
            return;
        }
        if (!session ||
            session.accountType !== 'organization' ||
            !this.fileOwner ||
            !this.isCurrentSession(this.fileOwner)) {
            this.removeFile();
            this.errorMessage.set('Your account changed. Select the letter again for the current organization.');
            return;
        }
        if (!this.image) {
            this.errorMessage.set('Letter image is required.');
            return;
        }
        this.isUploading.set(true);
        this.errorMessage.set('');
        this.accounts
            .uploadDeterminationLetter(session, this.image)
            .pipe(takeUntil(this.sessionChanges.pipe(filter((current) => !this.isCurrentSession(session, current)))), takeUntilDestroyed(this.destroyRef), finalize(() => this.isUploading.set(false)))
            .subscribe({
            next: () => {
                if (!this.isCurrentSession(session))
                    return;
                this.removeFile();
                const path = this.route.snapshot.queryParamMap.get('flow') === 'signup-onboarding'
                    ? '/signup/account-onboarding'
                    : '/signup/stripe-verification';
                void this.router.navigate([path], { queryParams: this.route.snapshot.queryParams });
            },
            error: () => this.errorMessage.set('Unable to upload the determination letter. Your selection is retained; please retry.'),
        });
    }
    isCurrentSession(expected, current = this.sessions.session()) {
        return (current?.accountId === expected.accountId &&
            current.organizationId === expected.organizationId &&
            current.accountType === expected.accountType &&
            current.token === expected.token);
    }
    static ɵfac = function UploadDeterminationLetterComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || UploadDeterminationLetterComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: UploadDeterminationLetterComponent, selectors: [["app-upload-determination-letter"]], viewQuery: function UploadDeterminationLetterComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(FilePickerComponent, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.picker = _t.first);
        } }, hostAttrs: [1, "web-source-page"], decls: 29, vars: 6, consts: [["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/web-source/css/public-pages.css`], [1, "platform-onboarding-banner"], [1, "container-new"], [1, "light-text"], [1, "row"], [1, "left-section", "col-lg-8", "offset-lg-2"], [1, "information"], [1, "letter-introduction"], [1, "tabel-data", "table-preview-box", "mt-4", "edit-store-form-update", 3, "submit"], [1, "form-lable-update"], [1, "store-logo-box", "position-relative", "text-center"], ["accept", ".jpg,.jpeg,.png"], ["role", "status"], ["role", "alert", 1, "e-error"], [1, "d-flex", "justify-content-start", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "disabled"], ["alt", "Selected determination letter", 1, "img-fluid", "letter-preview", 3, "src"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["accept", ".jpg,.jpeg,.png", 3, "selected"]], template: function UploadDeterminationLetterComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "link", 0);
            i0.ɵɵelementStart(1, "section", 1)(2, "div", 2)(3, "h1");
            i0.ɵɵtext(4, "Upload IRS ");
            i0.ɵɵelementStart(5, "span", 3);
            i0.ɵɵtext(6, "Determination Letter");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(7, "div", 2)(8, "div", 4)(9, "div", 5)(10, "div", 6)(11, "h5", 7)(12, "strong");
            i0.ɵɵtext(13, "Please upload a copy of your IRS Determination Letter (Form 1023/1023-EZ approval).");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "p");
            i0.ɵɵtext(15, " This document confirms your organization\u2019s 501(c)(3) tax-exempt status and allows us to verify your eligibility for fundraising and tax-deductible donations. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "p");
            i0.ɵɵtext(17, "You can upload a scan or a clear photo of your IRS Determination Letter.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "form", 8);
            i0.ɵɵlistener("submit", function UploadDeterminationLetterComponent_Template_form_submit_18_listener($event) { $event.preventDefault(); return ctx.upload(); });
            i0.ɵɵelementStart(19, "label", 9);
            i0.ɵɵtext(20, "Upload IRS Determination Letter");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(21, UploadDeterminationLetterComponent_Conditional_21_Template, 6, 3, "div", 10);
            i0.ɵɵconditionalCreate(22, UploadDeterminationLetterComponent_Conditional_22_Template, 1, 0, "app-file-picker", 11);
            i0.ɵɵconditionalCreate(23, UploadDeterminationLetterComponent_Conditional_23_Template, 2, 0, "p", 12);
            i0.ɵɵconditionalCreate(24, UploadDeterminationLetterComponent_Conditional_24_Template, 2, 0, "p", 12);
            i0.ɵɵconditionalCreate(25, UploadDeterminationLetterComponent_Conditional_25_Template, 2, 1, "p", 13);
            i0.ɵɵelementStart(26, "div", 14)(27, "button", 15);
            i0.ɵɵtext(28, " Upload Letter ");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(21);
            i0.ɵɵconditional(ctx.preview() ? 21 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.isUploading() ? 22 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isReading() ? 23 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isUploading() ? 24 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 25 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.isReading() || ctx.isUploading() || !ctx.preview());
        } }, dependencies: [ButtonModule, i1.ButtonComponent, FilePickerComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.letter-introduction[_ngcontent-%COMP%] {\n  margin-bottom: 23px;\n  margin-top: 20px;\n}\n.letter-preview[_ngcontent-%COMP%] {\n  max-height: 360px;\n  object-fit: contain;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(UploadDeterminationLetterComponent, [{
        type: Component,
        args: [{ selector: 'app-upload-determination-letter', imports: [ButtonModule, FilePickerComponent], host: { class: 'web-source-page' }, template: "<link rel=\"stylesheet\" href=\"/assets/web-source/css/public-pages.css\" />\n<section class=\"platform-onboarding-banner\">\n  <div class=\"container-new\">\n    <h1>Upload IRS <span class=\"light-text\">Determination Letter</span></h1>\n  </div>\n</section>\n<div class=\"container-new\">\n  <div class=\"row\">\n    <div class=\"left-section col-lg-8 offset-lg-2\">\n      <div class=\"information\">\n        <h5 class=\"letter-introduction\">\n          <strong\n            >Please upload a copy of your IRS Determination Letter (Form 1023/1023-EZ\n            approval).</strong\n          >\n        </h5>\n        <p>\n          This document confirms your organization\u2019s 501(c)(3) tax-exempt status and allows us to\n          verify your eligibility for fundraising and tax-deductible donations.\n        </p>\n        <p>You can upload a scan or a clear photo of your IRS Determination Letter.</p>\n      </div>\n      <form\n        class=\"tabel-data table-preview-box mt-4 edit-store-form-update\"\n        (submit)=\"$event.preventDefault(); upload()\"\n      >\n        <label class=\"form-lable-update\">Upload IRS Determination Letter</label>\n        @if (preview()) {\n          <div class=\"store-logo-box position-relative text-center\">\n            <img\n              [src]=\"preview()\"\n              class=\"img-fluid letter-preview\"\n              alt=\"Selected determination letter\"\n            />\n            <p>{{ filename() }}</p>\n            <button ejs-button type=\"button\" (click)=\"removeFile()\" [disabled]=\"isUploading()\">\n              Remove letter\n            </button>\n          </div>\n        }\n        @if (!isUploading()) {\n          <app-file-picker accept=\".jpg,.jpeg,.png\" (selected)=\"selectFile($event)\" />\n        }\n        @if (isReading()) {\n          <p role=\"status\">Reading letter image\u2026</p>\n        }\n        @if (isUploading()) {\n          <p role=\"status\">Uploading determination letter\u2026</p>\n        }\n        @if (errorMessage()) {\n          <p role=\"alert\" class=\"e-error\">{{ errorMessage() }}</p>\n        }\n        <div class=\"d-flex justify-content-start flex-wrap mt-4\">\n          <button\n            ejs-button\n            type=\"submit\"\n            class=\"btn custom-btn greenBtn py-2 me-2\"\n            [disabled]=\"isReading() || isUploading() || !preview()\"\n          >\n            Upload Letter\n          </button>\n        </div>\n      </form>\n    </div>\n  </div>\n</div>\n", styles: [":host {\n  display: block;\n}\n.letter-introduction {\n  margin-bottom: 23px;\n  margin-top: 20px;\n}\n.letter-preview {\n  max-height: 360px;\n  object-fit: contain;\n}\n"] }]
    }], null, { picker: [{
            type: ViewChild,
            args: [FilePickerComponent]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(UploadDeterminationLetterComponent, { className: "UploadDeterminationLetterComponent", filePath: "src/app/features/auth/upload-determination-letter.component.ts", lineNumber: 17 }); })();
