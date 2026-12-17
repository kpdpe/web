import { of, switchMap, map } from 'rxjs';
import { postalCodeValidator } from '../../shared/address-fields/postal-code-validator';
import { StaffMemberService, staffArray } from '../staff-member/staff-member.service';
import { arrayFromApi } from '../../core/api/api-response';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { ChannelGuidedCreationComponent } from '../../shared/ui/channel-guided-creation.component';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { channelDetailsRequest, channelLocationRequest } from '../../shared/forms/channel-editor';
import { readImageFile, clearImageField } from '../../shared/image-field/read-image-file';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue, parseDate } from '../../shared/forms/value-conversion';
import { ChannelDownloadsComponent } from '../../shared/downloads/channel-downloads.component';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { LocationFieldsComponent } from '../../shared/location-fields/location-fields.component';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import {
  parseClassCalendarDate,
  buildClassSchedule,
  classCalendarDate,
  classDayName,
  monthlyRepeatOption,
} from './class-schedule';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  ButtonModule,
  CheckBoxModule,
  RadioButtonModule,
  SwitchModule,
} from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassRecord, ClassService, objectFromApi } from './class.service';

@Component({
  selector: 'app-class-edit-page',
  imports: [CampaignSupportBannerComponent,ChannelGuidedCreationComponent,
    ChannelDownloadsComponent,
    CampaignSelectorComponent,
    LocationFieldsComponent,
    ClassNavigationComponent,
    RegistrationAdditionalInfoComponent,
    ModuleGuideComponent,
    AccountWorkspaceHeaderComponent,
    ImageFieldComponent,
    ButtonModule,
    CheckBoxModule,
    DatePickerModule,
    DropDownListModule,
    NgClass,
    NumericTextBoxModule,
    RadioButtonModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    TimePickerModule,
  ],
  templateUrl: './class-edit.page.html',
  styleUrl: './class-edit.page.css',
})
export class ClassEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly guidedExpert = signal(!!this.supportContext?.creationChannel);
  get campaignOrganizationId(): string {
    return String((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())) || '');
  }

  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly staffService = inject(StaffMemberService);
  readonly transportationServices = signal<Record<string, unknown>[]>([]);
  readonly transportationStaff = signal<{ id: string; name: string }[]>([]);
  readonly transportationError = signal('');
  private transportationLoaded = false;

  loadTransportationOptions(): void {
    if (this.transportationLoaded) return;
    const organizationId = this.organizationId();
    if (!organizationId) return;
    this.transportationLoaded = true;
    this.classService.getTransportationServices(organizationId).subscribe({
      next: response => {
        if (organizationId !== this.organizationId()) return;
        this.transportationServices.set([...arrayFromApi<Record<string, unknown>>(response, 'transportation_services', 'serviceProviderList')]);
      },
      error: () => { this.transportationLoaded = false; this.transportationError.set('Unable to load transportation services. Turn the notification toggle off and on to retry.'); },
    });
    this.staffService.getOrganizationStaffMembers(organizationId).subscribe({
      next: response => {
        if (organizationId !== this.organizationId()) return;
        this.transportationStaff.set(staffArray(response).map(staff => ({
          id: String(staff.organization_staff_id ?? staff.staff_id ?? staff.id ?? ''),
          name: [staff.first_name, staff.last_name].filter(Boolean).join(' ') || staff.email || '',
        })));
      },
      error: () => { this.transportationLoaded = false; this.transportationError.set('Unable to load staff contacts. Turn the notification toggle off and on to retry.'); },
    });
  }

  private transportationOffset(): number | null {
    const value = this.classForm.getRawValue();
    const start = calendarMinutes(value.start_date, value.class_start_time);
    const notification = calendarMinutes(value.notification_date, value.notification_time);
    return start === null || notification === null ? null : start - notification;
  }
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly selectedDays = signal<readonly string[]>([]);
  readonly previewUrl = signal('');
  readonly showDownloads = signal(
    this.route.snapshot.data['channelSection'] === 'downloads' || this.route.snapshot.queryParamMap?.get('section') === 'downloads',
  );
  readonly downloadAssetUrl = signal('');
  readonly downloadOpen = signal<boolean | undefined>(undefined);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly recurrenceFields = { text: 'name', value: 'value' };
  readonly recurrenceOptions = [
    { name: "Don't Repeat", value: 'onetime' },
    { name: 'Daily', value: 'daily' },
    { name: 'Weekly', value: 'weekly' },
    { name: 'Monthly', value: 'monthly' },
  ];
  readonly dayOptions = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  classId = '';
  // Class dates cannot be in the past, on add or edit.
  readonly today = (() => { const now = new Date(); now.setHours(0, 0, 0, 0); return now; })();
  private originalDates: Record<string, number | null> = {};
  // Existing past dates must still display on edit; only changing to a
  // different past date is blocked.
  // Stable minimum-date properties (method bindings returning a new Date on
  // every change-detection cycle do not reliably reach the picker).
  startDateMin: Date = this.today;
  endDateMin: Date = this.today;
  recurringEndMin: Date = this.today;
  private refreshDateMinimums(): void {
    const minFor = (control: string) => {
      const original = this.originalDates[control];
      return original != null && original < this.today.getTime() ? new Date(original) : this.today;
    };
    this.startDateMin = minFor('start_date');
    this.endDateMin = minFor('class_end_date');
    this.recurringEndMin = minFor('recurring_end_datetime');
  }
  private loadedClass: Partial<ClassRecord> = {};
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;

  readonly classForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    campaign_id: ['', Validators.required],
    start_date: [null as Date | null, Validators.required],
    class_start_time: [null as Date | null, Validators.required],
    class_end_date: [null as Date | null],
    class_end_time: [null as Date | null, Validators.required],
    recurrence: ['onetime'],
    repeat_option: ['repeat_1'],
    recurring_end_datetime: [null as Date | null],
    interval: [1],
    video_url: [''],
    instructor: [''],
    max_capacity: [1, [Validators.required, Validators.min(1)]],
    price: [null as number | null, [Validators.required, Validators.min(0.01)]],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    image_url: [''],
    open: [false],
    required_additional_info: [false],
    required_transportation_info: [false],
    transportation_service: [''],
    transportation_staff: [''],
    notification_date: [null as Date | null],
    notification_time: [null as Date | null],
    transportation_disclaimer: [''],
    location_name: ['', [Validators.required, Validators.pattern(/\S/)]],
    street_1: ['', [Validators.required, Validators.pattern(/\S/)]],
    street_2: [''],
    country_code: ['US', Validators.required],
    state: ['', [Validators.required, Validators.pattern(/\S/)]],
    city: ['', [Validators.required, Validators.pattern(/\S/)]],
    postal_code: ['', [Validators.required, postalCodeValidator]],
  });

  ngOnInit(): void {
    this.classId = stringValue(this.route.snapshot.paramMap.get('classid'));

    if (this.classId) {
      this.loadClass();
    }
  }

  toggleDay(day: string): void {
    const current = this.selectedDays();
    this.selectedDays.set(
      current.includes(day) ? current.filter((value) => value !== day) : [...current, day],
    );
  }

  clickUpload(file: File): void {
    readImageFile(file, (image) => {
      this.previewUrl.set(image.dataUrl);
      this.uploadedImage = image.base64;
      this.deleteImage = false;
    });
  }

  removeImage(event: Event): void {
    clearImageField(
      {
        clearUpload: () => {
          this.uploadedImage = '';
        },
        preview: this.previewUrl,
        field: this.classForm.controls.image_url,
        markDeleted: () => {
          this.deleteImage = true;
        },
        picker: this.selectFile,
      },
      event,
    );
  }

  showFieldError(name: keyof typeof this.classForm.controls): boolean {
    return showControlError(this.classForm.controls[name]);
  }

  showTransportationFieldError(name: 'transportation_service' | 'transportation_staff' | 'notification_date' | 'notification_time'): boolean {
    const control = this.classForm.controls[name];
    return control.touched && !control.value;
  }

  saveClass(): void {
    const requestSession = this.sessions.session();
    if (this.saving()) return;
    const rawDates = this.classForm.getRawValue();
    const isPastDay = (value: Date | null) => {
      if (!value) return false;
      const day = new Date(value);
      day.setHours(0, 0, 0, 0);
      return day < this.today;
    };
    const changedPast = (control: 'start_date' | 'class_end_date' | 'recurring_end_datetime', value: Date | null) =>
      isPastDay(value) && value!.getTime() !== this.originalDates[control];
    if (changedPast('start_date', rawDates.start_date) || changedPast('class_end_date', rawDates.class_end_date) || changedPast('recurring_end_datetime', rawDates.recurring_end_datetime)) {
      this.classForm.markAllAsTouched();
      this.setStatus('Class start, end and recurring end dates cannot be in the past. Choose a current or future date.', 'error');
      return;
    }
    if (this.classForm.invalid) {
      this.classForm.markAllAsTouched();
      this.setStatus('Complete the required class fields before saving.', 'error');
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId) return;
    const form = this.classForm.getRawValue();
    const transportationEnabled = form.required_additional_info && form.required_transportation_info;
    const notificationOffset = this.transportationOffset();
    if (transportationEnabled && (!form.transportation_service || !form.transportation_staff || notificationOffset === null || notificationOffset <= 0)) {
      this.classForm.markAllAsTouched();
      this.transportationError.set('Select a transportation service and staff contact, and set a notification date and time before the class start.');
      return;
    }
    this.transportationError.set('');
    const payload = {
      ...(this.classId ? { class_id: this.classId } : {}),
      ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
        ? { owner_account_id: organizationId }
        : {}),
      class: {
        ...(!this.classId ? { creation_source: 'expert' as const } : {}),
        account_id: organizationId,
        ...channelDetailsRequest(form, { trimText: true, omitEmptyCampaign: false }),
        ...channelImageRequest(
          {
            localImage: this.uploadedImage,
            generatedImage: this.generatedImageUri,
            savedImageUrl: form.image_url,
            deleted: this.deleteImage,
          },
          'base64_image',
          null,
        ),
        delete_image: this.deleteImage,
        instructor: form.instructor.trim(),
        location_name: form.location_name.trim(),
        location: channelLocationRequest(form, { trimText: true, emptyStreet2AsNull: true }),
        max_capacity: Number(form.max_capacity || 1),
        price: Number(form.price || 0),
        start_date: toApiDate(form.start_date),
        class_start_time: toApiTime(form.class_start_time),
        end_date: toApiDate(form.class_end_date),
        class_end_time: toApiTime(form.class_end_time),
        schedule: this.recurrencePayload(form),
        open: form.open,
        require_additional_info: form.required_additional_info,
        require_transportation_service: transportationEnabled,
        transportation_service_ids: transportationEnabled ? [form.transportation_service] : [],
        transportation_notification_offset: transportationEnabled ? notificationOffset : 0,
        staff_id: transportationEnabled ? form.transportation_staff : '',
        disclaimer: transportationEnabled ? form.transportation_disclaimer : '',
      },
    };
    const request = this.classId
      ? this.classService.updateOrganizationClass(organizationId, this.classId, payload)
      : this.classService.saveOrganizationClass(organizationId, payload);
    const wasEditing = Boolean(this.classId);
    let classSaved = false;
    const saveWithFields = request.pipe(switchMap(response => {
      classSaved = true;
      if (!requestSession || !sessionMatches(requestSession, this.sessions.session()) || organizationId !== this.organizationId()) {
        throw new Error('The organization changed while saving.');
      }
      const saved = objectFromApi<ClassRecord>(response, 'class');
      const createdId = typeof response === 'string' ? response : saved.class_id;
      this.classId = this.classId || String(createdId ?? '');
      if (!transportationEnabled) return of(response);
      if (!this.classId) throw new Error('The saved class identifier was not returned.');
      return this.classService.ensureTransportationFields(organizationId, this.classId).pipe(map(() => response));
    }));
    saveChannelRequest({
      saving: this.saving,
      request: () => saveWithFields,
      next: () => {
        void this.router.navigate(this.supportRoute(['/class']), {
          queryParams: this.supportContext?.creationChannel
            ? { organization: this.supportContext.value.organization.organization_id }
            : {},
          state: { classSaveResult: wasEditing ? 'updated' : 'created' },
        });
      },
      error: () => {
        this.setStatus(classSaved ? 'Class saved, but transportation questions could not be saved. Please retry Save Class before accepting registrations.' : 'Unable to save class.', 'error');
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private recurrencePayload(
    form: ReturnType<typeof this.classForm.getRawValue>,
  ): Record<string, unknown> {
    return {
      ...buildClassSchedule(
        form.recurrence,
        Number(form.interval || 1),
        form.start_date,
        form.repeat_option,
        this.selectedDays(),
        form.recurring_end_datetime,
      ),
    };
  }

  private loadClass(): void {
    const organizationId = this.organizationId();
    if (!organizationId || !this.classId) return;
    this.classService.getOrganizationClassDetails(organizationId, this.classId).subscribe({
      next: (response) => {
        const row = objectFromApi<ClassRecord>(response, 'class', 'classData');
        this.loadedClass = row;
        this.generatedImageUri = imageS3Uri(row);
        this.downloadOpen.set(row.open);
        this.downloadAssetUrl.set(stringValue(row.qrcode_url));
        this.selectedDays.set((row.schedule?.by_day ?? []).map(classDayName).filter(Boolean));
        this.classForm.patchValue({
          name: stringValue(row.name),
          campaign_id: stringValue(row.campaign_id),
          start_date: parseClassCalendarDate(row.start_date),
          class_start_time: classTimeValue(row.class_start_time),
          class_end_date: parseClassCalendarDate(row.end_date ?? row.class_end_date),
          class_end_time: classTimeValue(row.class_end_time),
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
          required_additional_info: Boolean(
            row.require_additional_info ?? row.required_additional_info,
          ),
          required_transportation_info: Boolean(
            row.require_transportation_service ?? row.required_transportation_info,
          ),
          transportation_service: row.transportation_service_ids?.[0] ?? '',
          transportation_staff: row.staff_id ?? '',
          transportation_disclaimer: row.disclaimer ?? '',
          location_name: stringValue(row.location_name),
          street_1: stringValue(row.location?.street_1),
          street_2: stringValue(row.location?.street_2),
          state: stringValue(row.location?.state),
          city: stringValue(row.location?.city),
          postal_code: stringValue(row.location?.postal_code),
          country_code: stringValue(row.location?.country_code) || 'US',
        });
        this.originalDates = {
          start_date: this.classForm.controls.start_date.value?.getTime() ?? null,
          class_end_date: this.classForm.controls.class_end_date.value?.getTime() ?? null,
          recurring_end_datetime: this.classForm.controls.recurring_end_datetime.value?.getTime() ?? null,
        };
        this.refreshDateMinimums();
        const start = calendarMinutes(this.classForm.controls.start_date.value, this.classForm.controls.class_start_time.value);
        if (start !== null && row.transportation_notification_offset != null) {
          const notification = new Date((start - row.transportation_notification_offset) * 60000);
          const calendar = new Date(notification.getUTCFullYear(), notification.getUTCMonth(), notification.getUTCDate(), notification.getUTCHours(), notification.getUTCMinutes());
          this.classForm.patchValue({ notification_date: calendar, notification_time: calendar });
        }
        if (this.classForm.controls.required_transportation_info.value) this.loadTransportationOptions();
        this.previewUrl.set(stringValue(row.image_url ?? row.image_uri));
      },
      error: () => this.setStatus('Unable to load class details.', 'error'),
    });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(message: string, type: 'info' | 'error' | 'success'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}

function toApiDate(value: Date | null): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return classCalendarDate(date);
}

function toApiTime(value: Date | null): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:00.000Z`;
}

// Class APIs store calendar dates, wall-clock times and a relative lead time.
// Use calendar arithmetic so the browser time zone cannot change that lead time.
function calendarMinutes(date: Date | null, time: Date | null): number | null {
  if (!date || !time || !Number.isFinite(date.getTime()) || !Number.isFinite(time.getTime())) return null;
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), time.getHours(), time.getMinutes()) / 60000;
}

function classTimeValue(value: unknown): Date | null {
  const match = String(value ?? '').match(/(?:T|^)(\d{2}):(\d{2})(?::(\d{2}))?/);
  if (!match) return null;
  return new Date(2000, 0, 1, Number(match[1]), Number(match[2]), Number(match[3] ?? 0));
}