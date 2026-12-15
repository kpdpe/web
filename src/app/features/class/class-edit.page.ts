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
  readonly guidedExpert = signal(false);
  get campaignOrganizationId(): string {
    return String((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())) || '');
  }

  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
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
  private loadedClass: Partial<ClassRecord> = {};
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;

  readonly classForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    campaign_id: ['', Validators.required],
    start_date: [null as Date | null],
    class_start_time: [null as Date | null],
    class_end_date: [null as Date | null],
    class_end_time: [null as Date | null],
    recurrence: ['onetime'],
    repeat_option: ['repeat_1'],
    recurring_end_datetime: [null as Date | null],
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
    country_code: ['US'],
    state: [''],
    city: [''],
    postal_code: [''],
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

  showFieldError(name: 'name' | 'description'): boolean {
    return showControlError(this.classForm.controls[name]);
  }

  saveClass(): void {
    const requestSession = this.sessions.session();
    if (this.saving()) return;
    if (this.classForm.invalid) {
      this.classForm.markAllAsTouched();
      this.setStatus('Complete the required class fields before saving.', 'error');
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId) return;
    const form = this.classForm.getRawValue();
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
        end_date: toApiDate(form.class_end_date || form.start_date),
        class_end_time: toApiTime(form.class_end_time),
        schedule: this.recurrencePayload(form),
        open: form.open,
        require_additional_info: form.required_additional_info,
        require_transportation_service: form.required_transportation_info,
        transportation_service_ids: this.loadedClass.transportation_service_ids ?? [],
        transportation_notification_offset:
          this.loadedClass.transportation_notification_offset ?? 0,
        staff_id: this.loadedClass.staff_id ?? '',
        disclaimer: this.loadedClass.disclaimer ?? '',
      },
    };
    const request = this.classId
      ? this.classService.updateOrganizationClass(organizationId, this.classId, payload)
      : this.classService.saveOrganizationClass(organizationId, payload);
    saveChannelRequest({
      saving: this.saving,
      request: () => request,
      next: () => {
        this.setStatus(this.classId ? 'Class updated.' : 'Class created.', 'success');
        void this.router.navigate(this.supportRoute(['/class']));
      },
      error: () => {
        this.setStatus('Unable to save class.', 'error');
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
          required_additional_info: Boolean(
            row.require_additional_info ?? row.required_additional_info,
          ),
          required_transportation_info: Boolean(
            row.require_transportation_service ?? row.required_transportation_info,
          ),
          location_name: stringValue(row.location_name),
          street_1: stringValue(row.location?.street_1),
          street_2: stringValue(row.location?.street_2),
          state: stringValue(row.location?.state),
          city: stringValue(row.location?.city),
          postal_code: stringValue(row.location?.postal_code),
          country_code: stringValue(row.location?.country_code) || 'US',
        });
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
