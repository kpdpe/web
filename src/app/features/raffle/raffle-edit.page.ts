import { RaffleBundleDefinition, raffleBundleError } from '../../shared/sponsorship/raffle-bundle-validation';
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
import { dateValue, numberValue, stringValue } from '../../shared/forms/value-conversion';
import { ChannelDownloadsComponent } from '../../shared/downloads/channel-downloads.component';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';

import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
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
  readonly guidedExpert = signal(false);
  get campaignOrganizationId(): string {
    return String((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())) || '');
  }

  @ViewChild(ImageFieldComponent)
  private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly raffleService = inject(RaffleService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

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
  raffleId = '';
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;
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

  ngOnInit(): void {
    this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));

    if (this.raffleId) {
      this.loadRaffle();
    }
  }

  showFieldError(field: 'name' | 'description'): boolean {
    return showControlError(this.raffleForm.controls[field]);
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
  addBundle(): void { this.raffleBundles.push(this.bundleRow()); }
  removeBundle(index: number): void { this.raffleBundles.removeAt(index); }

  saveRaffle(): void {
    const bundleError = raffleBundleError(this.raffleBundles.getRawValue());
    if (bundleError) { this.setStatus('error', bundleError); return; }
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
          ...(session.accountType.toLowerCase() === 'staff'
            ? { owner_account_id: organizationId }
            : {}),
          ...(this.raffleId ? { event_id: this.raffleId } : {}),
          ...channelDetailsRequest(value),
          event_datetime: value.event_datetime,
          drawing_datetime: value.drawing_datetime,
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
        void this.router.navigate(this.supportRoute(['/raffle']));
      },
      success: () =>
        this.raffleId ? 'Raffle updated successfully.' : 'Raffle saved successfully.',
      failure: 'Unable to save raffle.',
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
      request: () => this.raffleService.getOrganizationRaffleDetails(organizationId, this.raffleId),
      apply: (response) => {
        const raffle = objectFromApi<RaffleRecord>(response, 'raffle', 'event');
        this.raffleBundles.clear();
        (raffle.raffle_bundles ?? []).forEach(bundle => this.raffleBundles.push(this.bundleRow(bundle)));
        this.downloadOpen.set(raffle.open);
        this.downloadAssetUrl.set(stringValue(raffle.qrcode_url));
        this.generatedImageUri = imageS3Uri(raffle);
        const imageUrl = stringValue(raffle.image_url ?? raffle.image_uri ?? raffle.image);

        this.raffleForm.patchValue({
          ...channelEditorValues(raffle),
          event_datetime: dateValue(raffle.event_datetime),
          drawing_datetime: dateValue(raffle.drawing_datetime),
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

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
