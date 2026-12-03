import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { postalCodeValidator } from '../../shared/address-fields/postal-code-validator';
import { RaffleBundleDefinition, raffleBundleError } from './raffle-bundle-validation';
import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { ChannelGuidedCreationComponent } from '../../shared/ui/channel-guided-creation.component';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { LocationFieldsComponent } from '../../shared/location-fields/location-fields.component';
import { channelDetailsRequest, channelLocationRequest } from '../../shared/forms/channel-editor';
import { clearImageField } from '../../shared/image-field/read-image-file';
import { loadRecord } from '../../shared/ui/load-records';
import { channelEditorValues, saveChannelRecord } from '../../shared/forms/channel-editor';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { numberValue, stringValue } from '../../shared/forms/value-conversion';
import { ChannelDownloadsComponent } from '../../shared/downloads/channel-downloads.component';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';

import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { CurrencyPipe, DecimalPipe, DOCUMENT, NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, RaffleRecord, RaffleService } from './raffle.service';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { organizationDateTimeForPicker, organizationDateTimeToUtc, organizationTimeZone } from '../event/event-time-zone';
import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-raffle-edit-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,ChannelGuidedCreationComponent,
    LocationFieldsComponent,
    ChannelDownloadsComponent,
    CampaignSelectorComponent,
    ImageFieldComponent,
    RegistrationAdditionalInfoComponent,
    ModuleGuideComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DateTimePickerModule,
    DropDownListModule,
    NgClass,
    CurrencyPipe,
    DecimalPipe,
    NumericTextBoxModule,
    RadioButtonModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    SponsorshipPackagesComponent,
  ],
  templateUrl: './raffle-edit.page.html',
  styleUrl: './raffle-edit.page.css',
})
export class RaffleEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly guidedExpert = signal(!!this.supportContext?.creationChannel);
  get campaignOrganizationId(): string {
    return String((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())) || '');
  }

  @ViewChild(ImageFieldComponent)
  private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly raffleService = inject(RaffleService);
  private readonly profiles = inject(HomePageConfigurationService, { optional: true });
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  readonly showBundles = signal(this.route.snapshot.queryParamMap?.get('section') === 'bundles');

  readonly showPackages = signal(
    this.route.snapshot.queryParamMap?.get('section') === 'sponsorshippackages',
  );
  readonly showDownloads = signal(
    this.route.snapshot.data['channelSection'] === 'downloads' || this.route.snapshot.queryParamMap?.get('section') === 'downloads',
  );
  readonly downloadAssetUrl = signal('');
  readonly downloadOpen = signal<boolean | undefined>(undefined);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly previewUrl = signal('');
  readonly timeZone = signal('UTC');
  raffleId = '';
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;
  private organizationTimeZoneAvailable = false;
  eventType: 'raffle' = 'raffle';

  readonly raffleForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    campaign_id: ['', Validators.required],
    event_datetime: [null as Date | null, [Validators.required]],
    drawing_datetime: [null as Date | null, [Validators.required]],
    drawing_level: ['event'],
    price: [0, [Validators.required, Validators.min(0)]],
    video_url: [''],
    description: ['', [Validators.required]],
    image_url: [''],
    open: [false],
    required_additional_info: [false],
    do_physically: [false],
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
    this.raffleForm.controls.requires_location.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(enabled => {
        const postal = this.raffleForm.controls.postal_code;
        postal.setValidators(enabled ? [postalCodeValidator] : []);
        postal.updateValueAndValidity({ emitEvent: false });
        const country = this.raffleForm.controls.country_code;
        country.setValidators(enabled ? [Validators.required] : []);
        country.updateValueAndValidity({ emitEvent: false });
      });
  }

  ngOnInit(): void {
    this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));

    if (this.raffleId) {
      this.loadRaffle();
    } else {
      this.loadOrganizationTimeZone();
    }
  }

  showFieldError(field: 'name' | 'description' | 'event_datetime' | 'drawing_datetime' | 'price'): boolean {
    return showControlError(this.raffleForm.controls[field]);
  }

  showRaffleDateError(field: 'event_datetime' | 'drawing_datetime'): boolean {
    const control = this.raffleForm.controls[field];
    return control.invalid && control.touched;
  }

  touchRaffleDate(field: 'event_datetime' | 'drawing_datetime'): void {
    const control = this.raffleForm.controls[field];
    control.markAsTouched();
    control.updateValueAndValidity({ emitEvent: false });
  }

  onRaffleDateChange(field: 'event_datetime' | 'drawing_datetime'): void {
    const control = this.raffleForm.controls[field];
    control.markAsDirty();
    control.markAsTouched();
    this.validateRaffleSchedule();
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
        field: this.raffleForm.controls.image_url,
        markDeleted: () => {
          this.deleteImage = true;
        },
        picker: this.selectFile,
      },
      event,
    );
  }

  readonly raffleBundles = this.fb.array<ReturnType<RaffleEditPage['bundleRow']>>([]);
  private bundleRow(bundle?: RaffleBundleDefinition) {
    return this.fb.nonNullable.group({
      bundle_id: [bundle?.bundle_id ?? crypto.randomUUID()],
      name: [bundle?.name ?? '', Validators.required],
      entries_per_bundle: [bundle?.entries_per_bundle ?? 1, [Validators.required, Validators.min(1)]],
      price: [bundle?.price ?? 5, [Validators.required, Validators.min(0.01)]],
      available: [bundle?.available ?? true],
    });
  }
  addBundle(): void { if (!this.saving()) this.raffleBundles.push(this.bundleRow()); }
  removeBundle(index: number): void { if (!this.saving()) this.raffleBundles.removeAt(index); }

  bundlePricing(bundle: Partial<RaffleBundleDefinition>): { perTicket: number; savings: number } | null {
    const entries = Number(bundle.entries_per_bundle);
    const price = Number(bundle.price);
    if (!Number.isSafeInteger(entries) || entries < 1 || !Number.isFinite(price) || price <= 0) return null;
    const perTicket = price / entries;
    const singleTicketPrice = Number(this.raffleForm.controls.price.value);
    const savings = Number.isFinite(singleTicketPrice) && singleTicketPrice > perTicket
      ? Math.round((1 - perTicket / singleTicketPrice) * 1000) / 10 : 0;
    return { perTicket, savings };
  }

  saveRaffle(): void {
    this.raffleForm.markAllAsTouched();
    this.raffleBundles.markAllAsTouched();
    const bundleError = raffleBundleError(this.raffleBundles.getRawValue());
    if (bundleError) {
      this.setStatus('error', bundleError);
      this.scrollToRaffleError('raffle-bundles');
      return;
    }
    if (!this.validateRaffleSchedule()) {
      this.scrollToRaffleError();
      return;
    }
    if (this.raffleForm.invalid) {
      this.scrollToRaffleError();
      return;
    }
    saveChannelRecord({
      form: this.raffleForm,
      saving: this.saving,
      session: () => this.sessions.session(),
      organization: () => this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()),
      prepare: (session, organizationId) => {
        organizationId = this.supportContext?.value.organization.organization_id ?? organizationId;
        const value = this.raffleForm.getRawValue();
        const request = {
          ...(!this.raffleId ? { creation_source: 'expert' as const } : {}),
          owner_account_id: organizationId,
          ...(this.raffleId ? { event_id: this.raffleId } : {}),
          ...channelDetailsRequest(value),
          event_datetime: organizationDateTimeToUtc(value.event_datetime!, this.timeZone()),
          drawing_datetime: organizationDateTimeToUtc(value.drawing_datetime!, this.timeZone()),
          drawing_level: value.drawing_level,
          price: value.price,
          raffle_bundles: this.raffleBundles.getRawValue().map(bundle => ({ ...bundle, name: bundle.name.trim() })),
          ...channelImageRequest(
            {
              localImage: this.uploadedImage,
              generatedImage: this.generatedImageUri,
              savedImageUrl: value.image_url,
              deleted: this.deleteImage,
            },
            'base64_image',
            null,
          ),
          delete_image: this.deleteImage,
          require_additional_info: value.required_additional_info,
          open: value.open,
          do_physically: value.do_physically,
          requires_location: value.requires_location,
          location_name: value.location_name,
          location: channelLocationRequest(value),
        };

        return this.raffleId
          ? this.raffleService.updateOrganizationRaffle(organizationId, this.raffleId, request)
          : this.raffleService.saveOrganizationRaffle(organizationId, request);
      },
      complete: () => {
        void this.router.navigate(this.supportRoute(['/raffle']), {
          queryParams: this.supportContext?.creationChannel ? { organization: this.supportContext.value.organization.organization_id } : {},
          state: { raffleSaveResult: this.raffleId ? 'updated' : 'created' },
        });
      },
      success: () =>
        this.raffleId ? 'Raffle updated successfully.' : 'Raffle saved successfully.',
      failure: 'Unable to save raffle.',
      allowCapitalizedMessage: true,
      status: (type, message) => this.setStatus(type, message),
    });
  }

  private loadRaffle(): void {
    const organizationId = stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())));
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    loadRecord({
      request: () =>
        forkJoin({
          raffle: this.raffleService.getOrganizationRaffleDetails(organizationId, this.raffleId),
          profile: this.profiles?.getProfile(organizationId) ?? of(null),
        }),
      apply: (response) => {
        const result = response as { raffle: unknown; profile: Record<string, unknown> | null };
        const timeZone = result.profile ? organizationTimeZone(result.profile) : null;
        if (timeZone) {
          this.organizationTimeZoneAvailable = true;
          this.timeZone.set(timeZone);
        } else {
          this.organizationTimeZoneAvailable = false;
          this.setStatus('error', 'Organization time zone is unavailable. Configure it before scheduling raffle dates.');
        }
        const raffle = objectFromApi<RaffleRecord>(result.raffle, 'raffle', 'event');
        this.raffleBundles.clear();
        (raffle.raffle_bundles ?? []).forEach(bundle => this.raffleBundles.push(this.bundleRow(bundle)));
        this.downloadOpen.set(raffle.open);
        this.downloadAssetUrl.set(stringValue(raffle.qrcode_url));
        this.generatedImageUri = imageS3Uri(raffle);
        const imageUrl = stringValue(raffle.image_url ?? raffle.image_uri ?? raffle.image);

        this.raffleForm.patchValue({
          ...channelEditorValues(raffle),
          event_datetime: organizationDateTimeForPicker(raffle.event_datetime, this.timeZone()),
          drawing_datetime: organizationDateTimeForPicker(raffle.drawing_datetime, this.timeZone()),
          drawing_level: stringValue(raffle.drawing_level) || 'event',
          price: numberValue(raffle.price),
          required_additional_info: raffle.require_additional_info === true,
          do_physically: raffle.do_physically === true,
          requires_location: raffle.requires_location === true,
        });
        this.previewUrl.set(imageUrl);
      },
      status: (type, message) => this.setStatus(type, message),
      loadingMessage: 'Loading raffle...',
      message: () => '',
      failure: 'Unable to load raffle.',
      current: () => organizationId === (this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())),
    });
  }

  private loadOrganizationTimeZone(): void {
    const organizationId = stringValue(this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()));
    if (!organizationId || !this.profiles) return;
    this.profiles.getProfile(organizationId).subscribe({
      next: profile => {
        const timeZone = organizationTimeZone(profile as Record<string, unknown>);
        if (timeZone) {
          this.organizationTimeZoneAvailable = true;
          this.timeZone.set(timeZone);
        } else {
          this.organizationTimeZoneAvailable = false;
          this.setStatus('error', 'Organization time zone is unavailable. Configure it before scheduling raffle dates.');
        }
      },
      error: () => this.setStatus('error', 'Unable to load the organization time zone.'),
    });
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }

  private scrollToRaffleError(forcedTargetId?: string): void {
    setTimeout(() => {
      const formTargets = [
        { invalid: this.raffleForm.controls.campaign_id.invalid, id: 'raffle-campaign-field' },
        { invalid: this.raffleForm.controls.name.invalid, id: 'raffle-name-field' },
        { invalid: this.raffleForm.controls.event_datetime.invalid, id: 'raffle-event-date-field' },
        { invalid: this.raffleForm.controls.drawing_datetime.invalid, id: 'raffle-drawing-date-field' },
        { invalid: this.raffleForm.controls.price.invalid, id: 'raffle-price-field' },
        { invalid: this.raffleForm.controls.description.invalid, id: 'raffle-description-field' },
        { invalid: this.raffleForm.controls.postal_code.invalid || this.raffleForm.controls.country_code.invalid,
          id: 'raffle-location-field' },
        { invalid: this.raffleBundles.invalid, id: 'raffle-bundles' },
      ];
      const firstInvalid = formTargets.find(item => item.invalid);
      const target = forcedTargetId
        ? this.document.getElementById(forcedTargetId)
        : this.document.getElementById(firstInvalid?.id ?? 'raffle-save-status');
      target?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }, 0);
  }

  private validateRaffleSchedule(): boolean {
    const eventControl = this.raffleForm.controls.event_datetime;
    const drawingControl = this.raffleForm.controls.drawing_datetime;
    const eventDate = eventControl.value;
    const drawingDate = drawingControl.value;

    const eventErrors = { ...(eventControl.errors ?? {}) };
    delete eventErrors['past'];
    if (Object.keys(eventErrors).length) eventControl.setErrors(eventErrors);
    else eventControl.updateValueAndValidity({ emitEvent: false });

    const drawingErrors = { ...(drawingControl.errors ?? {}) };
    delete drawingErrors['past'];
    delete drawingErrors['beforeEvent'];
    if (Object.keys(drawingErrors).length) drawingControl.setErrors(drawingErrors);
    else drawingControl.updateValueAndValidity({ emitEvent: false });

    if (!eventDate || !drawingDate) return true;
    if (!this.organizationTimeZoneAvailable) {
      this.setStatus('error', 'Organization time zone is unavailable. Configure it before scheduling raffle dates.');
      return false;
    }

    const eventUtc = organizationDateTimeToUtc(eventDate, this.timeZone());
    const drawingUtc = organizationDateTimeToUtc(drawingDate, this.timeZone());
    let valid = true;

    const now = Date.now();
    if (eventUtc.getTime() < now) {
      eventControl.setErrors({ ...(eventControl.errors ?? {}), past: true });
      eventControl.markAsTouched();
      this.setStatus('error', 'Event Date Time cannot be in the past.');
      valid = false;
    }

    if (drawingUtc.getTime() < now) {
      drawingControl.setErrors({ ...(drawingControl.errors ?? {}), past: true });
      drawingControl.markAsTouched();
      this.setStatus('error', 'Draw Date Time cannot be in the past.');
      valid = false;
    }

    if (drawingUtc.getTime() < eventUtc.getTime()) {
      drawingControl.setErrors({ ...(drawingControl.errors ?? {}), beforeEvent: true });
      drawingControl.markAsTouched();
      this.setStatus('error', 'Draw Date Time should be greater then Event Date Time');
      valid = false;
    }

    return valid;
  }
}
