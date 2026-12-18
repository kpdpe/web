import { postalCodeValidator } from '../../shared/address-fields/postal-code-validator';
import { SaveNoticeService } from '../../shared/ui/save-notice.service';
import { EventSupportNavigationComponent } from './event-support-navigation.component';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { imagePublicationBlocked, recommendationImageUrl } from '../../shared/image-field/recommendation-image-policy';
import { GuidedDetailsRequired } from '../../shared/ui/guided-required-details';
import { GuidedRequiredDetailsComponent } from '../../shared/ui/guided-required-details.component';
import { EventRecommendationComponent } from './event-recommendation.component';
import { EventGuidedCreationService } from './event-guided-creation.service';
import { eventRecommendationValues, eventPublishValidation } from './event-recommendation.model';
import { CampaignPublishedComponent } from '../ai-assistant/campaign-published.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { GuidedCreationShellComponent } from '../../shared/ui/guided-creation-shell.component';
import { AI_PURPOSE_MIN_WORDS, purposeWordCount } from '../../core/config/ai-purpose-settings';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { channelDetailsRequest, channelLocationRequest } from '../../shared/forms/channel-editor';
import { clearImageField } from '../../shared/image-field/read-image-file';
import { loadRecord } from '../../shared/ui/load-records';
import { channelEditorValues, saveChannelRecord } from '../../shared/forms/channel-editor';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { dateValue, stringValue } from '../../shared/forms/value-conversion';
import { ChannelDownloadsComponent } from '../../shared/downloads/channel-downloads.component';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { LocationFieldsComponent } from '../../shared/location-fields/location-fields.component';

import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { EventWorkspaceBannerComponent } from './event-workspace-banner.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { eventDateTime } from './event-datetime';
import {
  organizationDateTimeForPicker,
  organizationDateTimeToUtc,
  organizationTimeZone,
} from './event-time-zone';
import { displayZone, PACIFIC_ZONE } from '../../shared/ui/organization-date';
import { MyAccountService } from '../my-account/my-account.service';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, DestroyRef, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { EventRecord, EventService, objectFromApi } from './event.service';

@Component({
  styleUrl: './event-edit.page.css',
  selector: 'app-event-edit-page',
  providers: [EventGuidedCreationService],
  imports: [EventSupportNavigationComponent, CampaignSupportBannerComponent,
    GuidedCreationShellComponent,
    GuidedRequiredDetailsComponent,
    EventRecommendationComponent,
    CampaignPublishedComponent,
    ChannelDownloadsComponent,
    CampaignSelectorComponent,
    ImageFieldComponent,
    LocationFieldsComponent,
    RegistrationAdditionalInfoComponent,
    EventWorkspaceBannerComponent,
    EventOrderNavigationComponent,
    MultiSelectModule,
    NumericTextBoxModule,
    SponsorshipPackagesComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DatePickerModule,
    DropDownListModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    TimePickerModule,
  ],
  templateUrl: './event-edit.page.html',
})
export class EventEditPage implements OnInit {
  readonly eventRoute = eventSupportNavigation();
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly managementPath = this.supportContext ? '/operations/events/support' : '/event';
  @ViewChild(EventRecommendationComponent) recommendationCard?: EventRecommendationComponent;
  get campaignOrganizationId(): string {
    return this.supportContext?.value.organization.organization_id || String(organizationIdFor(this.sessions.session()) || '');
  }

  @ViewChild(SponsorshipPackagesComponent)
  packageEditor?: SponsorshipPackagesComponent;
  @ViewChild(ImageFieldComponent)
  private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly guided = inject(EventGuidedCreationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly sessions = inject(AuthSessionService);
  private readonly eventService = inject(EventService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly accounts = inject(MyAccountService, { optional: true });
  readonly timeZone = signal(PACIFIC_ZONE);

  readonly showPackages = signal(
    this.route.snapshot.queryParamMap?.get('section') === 'sponsorshippackages',
  );
  readonly showDownloads = signal(
    this.route.snapshot.queryParamMap?.get('section') === 'downloads',
  );
  readonly downloadAssetUrl = signal('');
  readonly downloadOpen = signal<boolean | undefined>(undefined);
  private readonly saveNotice = inject(SaveNoticeService);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly previewUrl = signal('');
  eventId = '';
  // Event dates cannot be in the past, on add or edit (GIVE-3092).
  readonly today = (() => { const now = new Date(); now.setHours(0, 0, 0, 0); return now; })();
  private originalDates: Record<string, number | null> = {};
  startDateMin: Date = this.today;
  endDateMin: Date = this.today;
  private refreshDateMinimums(): void {
    const minFor = (control: string) => {
      const original = this.originalDates[control];
      return original != null && original < this.today.getTime() ? new Date(original) : this.today;
    };
    this.startDateMin = minFor('event_start_date');
    this.endDateMin = minFor('event_end_date');
  }
  eventType: any = 'ticket';
  readonly weekDays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ].map((name, value) => ({ name, value }));
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;

  readonly expertMode = this.fb.nonNullable.control(!!this.supportContext?.creationChannel);
  @ViewChild(GuidedRequiredDetailsComponent) requiredDetails?: GuidedRequiredDetailsComponent;
  readonly requestedDetails = signal<Record<string, unknown> | null>(null);
  private detailsPurpose = '';
  readonly eventImageReady = signal(false);
  get eventImagePending(): boolean { return imagePublicationBlocked(this.eventRecommendation() || {}, this.eventImageReady()); }
  readonly eventPurpose = this.fb.nonNullable.control('');
  readonly startingRecommendation = signal(false);
  readonly recommendationMessage = signal('');

  readonly recommendationStep = signal<1 | 2>(1);
  readonly eventRecommendation = signal<Record<string, unknown> | null>(null);
  readonly publishedEvent = signal<Record<string, unknown> | null>(null);
  readonly recommendationImageUrl = recommendationImageUrl;
  readonly publishingRecommendation = signal(false);
  readonly publishAttempted = signal(false);
  readonly eventSavedOnly = signal(false);
  private originalEventRecommendation: Record<string, unknown> | null = null;
  readonly eventPublishValidation = eventPublishValidation;

  startEventRecommendation(): void {
    if (this.startingRecommendation() || this.eventId || this.publishAttempted()) return;
    const purpose = this.eventPurpose.value.trim();
    if (purposeWordCount(purpose) < AI_PURPOSE_MIN_WORDS || purpose.length > 500) {
      this.recommendationMessage.set(`Tell us more about your event, including who it helps and what you plan to do. Enter at least ${AI_PURPOSE_MIN_WORDS} words and no more than 500 characters.`);
      return;
    }
    if (purpose !== this.detailsPurpose) this.requestedDetails.set(null);
    const details = this.requestedDetails() ? this.requiredDetails?.values() : {};
    if (!details) {
      this.recommendationMessage.set('Complete the requested details below.');
      return;
    }
    const session = this.sessions.session();
    if (!session || !organizationIdFor(session)) {
      this.recommendationMessage.set('Select an organization before starting an event.');
      return;
    }
    this.startingRecommendation.set(true);
    this.recommendationMessage.set('Generating your Event recommendation...');
    this.guided.recommend(session, purpose, details).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.startingRecommendation.set(false)),
    ).subscribe({
      next: data => {
        const event = eventRecommendationValues(data);
        if (!event['name']) {
          this.recommendationMessage.set('The recommendation is incomplete. Add more detail to your purpose and try again.');
          return;
        }
        this.eventImageReady.set(false);
        this.originalEventRecommendation = structuredClone(event);
        this.eventRecommendation.set(event);
        this.recommendationStep.set(2);
        this.recommendationMessage.set('');
      },
      error: error => {
        if (error instanceof GuidedDetailsRequired) { this.requestedDetails.set(error.data); this.detailsPurpose = purpose; }
        this.recommendationMessage.set(error?.message || 'Unable to generate an Event recommendation. Please try again.');
      },
    });
  }

  previousRecommendationStep(): void {
    if (this.startingRecommendation() || this.publishAttempted()) return;
    this.recommendationStep.set(1);
    this.recommendationMessage.set('');
  }

  undoEventRecommendation(): void {
    if (this.publishingRecommendation() || this.publishAttempted() || this.recommendationCard?.eventEditVisible()) return;
    if (this.originalEventRecommendation) this.eventRecommendation.set(structuredClone(this.originalEventRecommendation));
    this.recommendationMessage.set('');
  }

  publishEventRecommendation(saveOnly = false): void {
    const event = this.eventRecommendation();
    const session = this.sessions.session();
    if (!event || !session || this.publishingRecommendation() || this.publishedEvent()) return;
    if (!saveOnly && this.eventImagePending) return;
    const validation = eventPublishValidation(event);
    if (validation) {
      this.recommendationMessage.set(validation);
      this.saveNotice.show('error', validation);
      return;
    }
    if (!this.publishAttempted()) this.eventSavedOnly.set(saveOnly);
    this.publishAttempted.set(true);
    this.publishingRecommendation.set(true);
    this.saveNotice.begin(this.eventSavedOnly() ? 'Saving event draft…' : 'Publishing event…');
    this.recommendationMessage.set('');
    (this.eventSavedOnly() ? this.guided.save(session, event) : this.guided.publish(session, event)).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.publishingRecommendation.set(false)),
    ).subscribe({
      next: data => {
        this.publishedEvent.set(data);
        this.saveNotice.show('success', this.eventSavedOnly() ? 'Event draft saved successfully.' : 'Event published successfully.');
      },
      error: error => {
        // Before Publish is dispatched, validation failures can still be corrected.
        this.publishAttempted.set(this.guided.publicationStarted);
        const message = error?.message || 'Unable to confirm publication. Check the publish result.';
        this.recommendationMessage.set(message);
        this.saveNotice.show('error', message);
      },
    });
  }

  readonly eventForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    campaign_id: ['', Validators.required],
    recurrence: ['onetime'],
    days_in_week: this.fb.nonNullable.control<number[]>([]),
    recurring_interval: [1, [Validators.min(1)]],
    recurring_end_datetime: [null as Date | null],
    event_start_date: [null as Date | null, Validators.required],
    event_start_time: [null as Date | null, Validators.required],
    event_end_date: [null as Date | null, Validators.required],
    event_end_time: [null as Date | null, Validators.required],
    video_url: [''],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    image_url: [''],
    open: [false],
    required_additional_info: [false],
    location_name: ['', [Validators.required, Validators.pattern(/\S/)]],
    street_1: ['', [Validators.required, Validators.pattern(/\S/)]],
    street_2: [''],
    country_code: ['US', Validators.required],
    state: ['', [Validators.required, Validators.pattern(/\S/)]],
    city: ['', [Validators.required, Validators.pattern(/\S/)]],
    postal_code: ['', [Validators.required, postalCodeValidator]],
  });

  ngOnInit(): void {
    if (this.supportContext) {
      this.showPackages.set(this.route.snapshot.data['eventSection'] === 'sponsorshippackages');
      this.showDownloads.set(this.route.snapshot.data['eventSection'] === 'downloads');
      this.timeZone.set(displayZone(this.supportContext.value.organization.time_zone));
    } else {
      const session = this.sessions.session();
      if (session && this.accounts) {
        this.accounts.getProfile(session).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (profile) => this.timeZone.set(displayZone(organizationTimeZone(profile))),
          error: () => { },
        });
      }
    }
    this.eventId = stringValue(this.route.snapshot.paramMap.get('eventid'));
    this.eventForm.controls.recurrence.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.updateEventEndDateValidators());
    this.updateEventEndDateValidators();

    if (this.eventId) {
      this.loadEvent();
    }
  }

  showFieldError(
    field:
      | 'name'
      | 'description'
      | 'event_start_date'
      | 'event_start_time'
      | 'event_end_date'
      | 'event_end_time',
  ): boolean {
    return showControlError(this.eventForm.controls[field]);
  }

  private updateEventEndDateValidators(): void {
    const endDate = this.eventForm.controls.event_end_date;
    const endTime = this.eventForm.controls.event_end_time;
    if (this.eventForm.controls.recurrence.value === 'onetime') {
      endDate.setValidators(Validators.required);
      endTime.setValidators(Validators.required);
    } else {
      endDate.clearValidators();
      endTime.clearValidators();
    }
    endDate.updateValueAndValidity({ emitEvent: false });
    endTime.updateValueAndValidity({ emitEvent: false });
  }

  clickUpload(file: File): void {
    readImageFile(file, (image) => {
      this.uploadedImage = image.base64;
      this.previewUrl.set(image.dataUrl);
      this.deleteImage = false;
    });
  }

  removeImage(event?: Event): void {
    clearImageField(
      {
        clearUpload: () => {
          this.uploadedImage = '';
        },
        preview: this.previewUrl,
        field: this.eventForm.controls.image_url,
        markDeleted: () => {
          this.deleteImage = true;
        },
        picker: this.selectFile,
      },
      event,
    );
  }

  saveEvent(configurePackages = false): void {
    if (this.saving()) return;
    this.updateEventEndDateValidators();
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      this.saveNotice.dismiss();
      return;
    }
    saveChannelRecord({
      form: this.eventForm,
      saving: this.saving,
      session: () => this.sessions.session(),
      organization: () => this.campaignOrganizationId,
      prepare: (session, organizationId) => {
        organizationId = this.supportContext?.value.organization.organization_id || organizationId;
        const rawValue = this.eventForm.getRawValue();
        const value = {
          ...rawValue,
          event_end_date: dateValue(rawValue.event_end_date),
          event_end_time: dateValue(rawValue.event_end_time),
          recurring_end_datetime: dateValue(rawValue.recurring_end_datetime),
        };
        const start = eventDateTime(value.event_start_date, value.event_start_time);
        const end = eventDateTime(value.event_end_date, value.event_end_time);
        {
          const startDay = value.event_start_date ? new Date(value.event_start_date) : null;
          const endDay = value.event_end_date ? new Date(value.event_end_date) : null;
          startDay?.setHours(0, 0, 0, 0);
          endDay?.setHours(0, 0, 0, 0);
          const startChanged = value.event_start_date?.getTime() !== this.originalDates['event_start_date'];
          const endChanged = value.event_end_date?.getTime() !== this.originalDates['event_end_date'];
          if ((startChanged && startDay && startDay < this.today) || (endChanged && endDay && endDay < this.today)) {
            this.setStatus('error', 'Event start and end dates cannot be in the past. Choose a current or future date.');
            return;
          }
        }
        if (value.recurrence === 'onetime' && value.event_end_date && (!end || !start || end <= start)) {
          this.setStatus('error', 'Choose an event end date and time after its start.');
          return;
        }
        if (
          value.recurring_end_datetime &&
          start &&
          value.recurring_end_datetime.getTime() < new Date(start).getTime()
        ) {
          this.setStatus('error', 'The recurrence end date must follow the start date.');
          return;
        }
        const zone = displayZone(this.timeZone());
        const recurringEnd = value.recurring_end_datetime ? organizationDateTimeToUtc(value.recurring_end_datetime, zone) : value.recurring_end_datetime;
        const request = {
          ...(!this.eventId ? { creation_source: 'expert' as const } : {}),
          ...(session.accountType.toLowerCase() === 'staff'
            ? { owner_account_id: organizationId }
            : {}),
          ...(this.eventId ? { event_id: this.eventId, delete_image: this.deleteImage } : {}),
          ...channelDetailsRequest(value),
          event_datetime: eventDateTime(value.event_start_date, value.event_start_time, zone),
          event_end_datetime: value.recurrence === 'onetime' ? eventDateTime(value.event_end_date, value.event_end_time, zone) : null,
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
              ? { recurring_end_date: recurringEnd }
              : {}),
          },
          recurring_end_datetime: recurringEnd,
          ...channelImageRequest(
            {
              localImage: this.uploadedImage,
              generatedImage: this.generatedImageUri,
              savedImageUrl: value.image_url,
              deleted: this.deleteImage,
            },
            'base64_image',
          ),
          open: value.open,
          require_additional_info: value.required_additional_info,
          location_name: value.location_name,
          location: channelLocationRequest(value, { emptyStreet2AsNull: true }),
        };

        this.saveNotice.begin('Saving event…');
        return this.eventId
          ? this.eventService.updateOrganizationEvent(this.eventId, request)
          : this.eventService.saveOrganizationEvent(request);
      },
      complete: (response) => {
        if (this.supportContext?.creationChannel) {
          void this.router.navigate(['/operations/events/all'], { queryParams: { organization: this.campaignOrganizationId } });
          return;
        }

        if (configurePackages) {
          const saved = objectFromApi<EventRecord>(response, 'event', 'ticketEvent');
          const id = this.eventId || stringValue(saved.event_id || saved.id);
          if (!id) {
            this.setStatus(
              'info',
              'Event saved. Open it from Event Management to configure sponsorship packages.',
            );
            return;
          }
          this.eventId = id;
          this.showPackages.set(true);
          void this.router.navigate(['/event/edit', id], {
            queryParams: { section: 'sponsorshippackages' },
            replaceUrl: true,
          });
        } else {
          void this.router.navigate([this.managementPath], { queryParams: this.supportContext ? { organization: this.campaignOrganizationId } : {} });
        }
      },
      success: () => (this.eventId ? 'Event updated successfully.' : 'Event saved successfully.'),
      failure: 'Unable to save event.',
      allowCapitalizedMessage: true,
      status: (type, message) => this.setStatus(type, message),
    });
  }

  private loadEvent(): void {
    const organizationId = this.campaignOrganizationId;
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    loadRecord({
      request: () => this.eventService.getOrganizationEventDetails(organizationId, this.eventId),
      apply: (response) => {
        const event = objectFromApi<EventRecord>(response, 'event', 'ticketEvent');
        this.downloadOpen.set(event.open);
        this.downloadAssetUrl.set(stringValue(event.qrcode_url));
        this.generatedImageUri = imageS3Uri(event);
        const imageUrl = stringValue(event.image_url ?? event.image_uri ?? event.image);

        this.eventType = event.event_type || 'ticket';
        const zone = displayZone(this.timeZone());
        const pickerDate = (raw: unknown) =>
          organizationDateTimeForPicker(raw, zone) ?? dateValue(raw);
        this.eventForm.patchValue({
          ...channelEditorValues(event),
          event_start_date: pickerDate(event.event_start_date ?? event.event_datetime),
          event_start_time: pickerDate(event.event_start_time ?? event.event_datetime),
          event_end_date: pickerDate(event.event_end_date ?? event.event_end_datetime),
          event_end_time: pickerDate(event.event_end_time ?? event.event_end_datetime),
          required_additional_info:
            (event.require_additional_info ?? event.required_additional_info) === true,
          recurrence: event.recurring_settings?.frequency || event.recurrence || 'onetime',
          days_in_week: event.recurring_settings?.days_in_week || [],
          recurring_interval: event.recurring_settings?.recurring_interval || 1,
          recurring_end_datetime: pickerDate(
            event.recurring_settings?.recurring_end_date ?? event.recurring_end_datetime,
          ),
        });
        this.originalDates = {
          event_start_date: this.eventForm.controls.event_start_date.value?.getTime() ?? null,
          event_end_date: this.eventForm.controls.event_end_date.value?.getTime() ?? null,
        };
        this.refreshDateMinimums();
        this.previewUrl.set(imageUrl);
      },
      status: (type, message) => this.setStatus(type, message),
      loadingMessage: 'Loading event...',
      message: () => '',
      failure: 'Unable to load event.',
      current: () => organizationId === this.campaignOrganizationId && (!this.supportContext || this.supportContext.available),
    });
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
    this.saveNotice.show(type, message);
  }
}