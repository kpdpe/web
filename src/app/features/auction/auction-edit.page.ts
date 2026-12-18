import { postalCodeValidator } from '../../shared/address-fields/postal-code-validator';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { ChannelGuidedCreationComponent } from '../../shared/ui/channel-guided-creation.component';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { LocationFieldsComponent } from '../../shared/location-fields/location-fields.component';
import { channelDetailsRequest, channelLocationRequest } from '../../shared/forms/channel-editor';
import { clearImageField } from '../../shared/image-field/read-image-file';
import { loadRecord } from '../../shared/ui/load-records';
import { channelEditorValues, saveChannelRecord } from '../../shared/forms/channel-editor';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { dateValue, stringValue } from '../../shared/forms/value-conversion';

import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { NgClass } from '@angular/common';
import { Component, DestroyRef, OnInit, ViewChild, inject, signal } from '@angular/core';
import { organizationDateTimeForPicker, organizationDateTimeToUtc, organizationTimeZone, } from '../event/event-time-zone';
import { displayZone, PACIFIC_ZONE } from '../../shared/ui/organization-date';
import { MyAccountService } from '../my-account/my-account.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AuctionRecord, AuctionService, objectFromApi } from './auction.service';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';

@Component({
  selector: 'app-auction-edit-page',
  imports: [ChannelSupportNavigationComponent, CampaignSupportBannerComponent, ChannelGuidedCreationComponent, CampaignSelectorComponent,
    LocationFieldsComponent,
    RegistrationAdditionalInfoComponent,
    ModuleGuideComponent,
    AccountWorkspaceHeaderComponent,
    ImageFieldComponent,
    ButtonModule,
    DateTimePickerModule,
    DropDownListModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    SponsorshipPackagesComponent,
  ],
  templateUrl: './auction-edit.page.html',
  styleUrl: './auction-edit.page.css',
})
export class AuctionEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly guidedExpert = signal(!!this.supportContext?.creationChannel);
  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly auctionService = inject(AuctionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly accounts = inject(MyAccountService, { optional: true });
  readonly timeZone = signal(PACIFIC_ZONE);

  readonly showPackages = signal(
    this.route.snapshot.queryParamMap?.get('section') === 'sponsorshippackages',
  );
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly previewUrl = signal('');
  auctionId = '';
  // Auction dates cannot be in the past, on add or edit (GIVE-3093).
  readonly today = (() => { const now = new Date(); now.setHours(0, 0, 0, 0); return now; })();
  private originalDates: Record<string, number | null> = {};
  eventDateMin: Date = this.today;
  drawDateMin: Date = this.today;
  private refreshDateMinimums(): void {
    const minFor = (control: string) => {
      const original = this.originalDates[control];
      if (original == null) return this.today;
      const day = new Date(original); day.setHours(0, 0, 0, 0);
      return day < this.today ? day : this.today;
    };
    this.eventDateMin = minFor('event_datetime');
    this.drawDateMin = minFor('drawing_datetime');
  }
  private generatedImageUri = '';
  private base64Image = '';
  private deleteImage = false;
  eventType: 'auction' = 'auction';

  readonly auctionForm = this.fb.nonNullable.group({
    event_id: [''],
    campaign_id: ['', [Validators.required]],
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    event_datetime: [null as Date | null, [Validators.required]],
    drawing_datetime: [null as Date | null, [Validators.required]],
    video_url: [''],
    image_url: [''],
    open: [false],
    required_additional_info: [false],
    requires_location: [false],
    location_name: [''],
    street_1: [''],
    street_2: [''],
    country_code: ['US'],
    state: [''],
    city: [''],
    postal_code: [''],
  });

  constructor() {
    this.auctionForm.controls.requires_location.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(enabled => {
        const locationValidators = enabled
          ? [Validators.required, Validators.pattern(/\S/)]
          : [];
        for (const control of [
          this.auctionForm.controls.location_name,
          this.auctionForm.controls.street_1,
          this.auctionForm.controls.state,
          this.auctionForm.controls.city,
        ]) {
          control.setValidators(locationValidators);
          control.updateValueAndValidity({ emitEvent: false });
        }
        const postalCode = this.auctionForm.controls.postal_code;
        postalCode.setValidators(enabled ? [Validators.required, postalCodeValidator] : []);
        postalCode.updateValueAndValidity({ emitEvent: false });
        const country = this.auctionForm.controls.country_code;
        country.setValidators(enabled ? [Validators.required] : []);
        country.updateValueAndValidity({ emitEvent: false });
      });
  }

  ngOnInit(): void {
    if (this.supportContext) {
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
    this.auctionId = stringValue(this.route.snapshot.paramMap.get('auctionid'));
    if (this.auctionId) {
      this.loadAuction();
    }
  }

  showFieldError(field: 'name' | 'description' | 'event_datetime' | 'drawing_datetime',): boolean {
    return showControlError(this.auctionForm.controls[field]);
  }

  clickUpload(file: File): void {
    readImageFile(file, (image) => {
      this.base64Image = image.base64;
      this.previewUrl.set(image.dataUrl);
      this.deleteImage = false;
    });
  }

  removeImage(event?: Event): void {
    clearImageField(
      {
        clearUpload: () => {
          this.base64Image = '';
        },
        preview: this.previewUrl,
        field: this.auctionForm.controls.image_url,
        markDeleted: () => {
          this.deleteImage = true;
        },
        picker: this.selectFile,
      },
      event,
    );
  }

  saveAuction(): void {
    const { event_datetime, drawing_datetime } = this.auctionForm.getRawValue();
    const isPastDay = (value: Date | null) => {
      if (!value) return false;
      const day = new Date(value);
      day.setHours(0, 0, 0, 0);
      return day < this.today;
    };
    const changedPast = (control: 'event_datetime' | 'drawing_datetime', value: Date | null) =>
      isPastDay(value) && value!.getTime() !== this.originalDates[control];
    if (changedPast('event_datetime', event_datetime) || changedPast('drawing_datetime', drawing_datetime)) {
      this.auctionForm.markAllAsTouched();
      this.setStatus('error', 'Auction date and draw date cannot be in the past. Choose a current or future date.');
      return;
    }
    if (this.auctionForm.invalid) {
      this.auctionForm.markAllAsTouched();
      this.setStatus('error', 'Please complete all required fields.');
      return;
    }

    this.setStatus(
      'info',
      this.auctionId ? 'Updating auction...' : 'Saving auction...'
    );

    saveChannelRecord({
      form: this.auctionForm,
      saving: this.saving,
      session: () => this.sessions.session(),
      organization: () => this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()),
      prepare: (_session, organizationId) => {
        organizationId = this.supportContext?.value.organization.organization_id ?? organizationId;
        const value = this.auctionForm.getRawValue();
        const zone = displayZone(this.timeZone());
        const toUtc = (date: Date | null) => date ? organizationDateTimeToUtc(date, zone).toISOString() : date;
        const request: Record<string, unknown> = {
          ...(!this.auctionId ? { creation_source: 'expert' as const } : {}),
          ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
            ? { owner_account_id: organizationId }
            : {}),
          ...channelDetailsRequest(value, { omitEmptyCampaign: false }),
          event_datetime: toUtc(value.event_datetime),
          drawing_datetime: toUtc(value.drawing_datetime),
          ...channelImageRequest(
            {
              localImage: this.base64Image,
              generatedImage: this.generatedImageUri,
              savedImageUrl: value.image_url,
              deleted: this.deleteImage,
            },
            'base64_image',
          ),
          open: value.open,
          require_additional_info: value.required_additional_info,
          requires_location: value.requires_location,
        };
        if (this.auctionId) {
          request['event_id'] = value.event_id || this.auctionId;
          request['delete_image'] = this.deleteImage;
        }
        if (value.requires_location) {
          request['location_name'] = value.location_name;
          request['location'] = channelLocationRequest(value, { emptyStreet2AsNull: true });
        }

        return this.auctionId
          ? this.auctionService.updateOrganizationAuction(organizationId, this.auctionId, request)
          : this.auctionService.saveOrganizationAuction(organizationId, request);
      },
      complete: () => {
        void this.router.navigate(this.supportRoute(['/auction']), { queryParams: this.supportContext?.creationChannel ? { organization: this.supportContext.value.organization.organization_id } : {}, state: { auctionSaved: this.auctionId ? 'updated' : 'created' } });
      },
      success: () =>
        this.auctionId ? 'Auction updated successfully.' : 'Auction saved successfully.',
      failure: 'Unable to save auction.',
      allowCapitalizedMessage: true,
      status: (type, message) => this.setStatus(type, message),
    });
  }

  private loadAuction(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      return;
    }
    loadRecord({
      request: () =>
        this.auctionService.getOrganizationAuctionDetails(organizationId, this.auctionId),
      apply: (response) => {
        const auction = objectFromApi<AuctionRecord>(response, 'auction', 'event');

        this.generatedImageUri = imageS3Uri(auction);
        const imageUrl = stringValue(auction.image_url ?? auction.image_uri ?? auction.image);
        const zone = displayZone(this.timeZone());
        const pickerDate = (raw: unknown) => organizationDateTimeForPicker(raw, zone) ?? dateValue(raw);
        this.auctionForm.patchValue({
          ...channelEditorValues(auction),
          event_id: stringValue(auction.event_id ?? auction.auction_id ?? auction.id),
          event_datetime: pickerDate(auction.event_datetime),
          drawing_datetime: pickerDate(auction.drawing_datetime),
          required_additional_info: auction.require_additional_info === true,
          requires_location: auction.requires_location === true,
        });
        this.originalDates = {
          event_datetime: this.auctionForm.controls.event_datetime.value?.getTime() ?? null,
          drawing_datetime: this.auctionForm.controls.drawing_datetime.value?.getTime() ?? null,
        };
        this.refreshDateMinimums();
        this.previewUrl.set(imageUrl);
      },
      status: (type, message) => this.setStatus(type, message),
      loadingMessage: 'Loading auction...',
      message: () => '',
      failure: 'Unable to load auction.',
      current: () => organizationId === (this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())),
    });
  }

  organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}