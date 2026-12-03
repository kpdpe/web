import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { dateValue, numberValue, stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AuctionBidSummary, AuctionItem, AuctionService, objectFromApi } from './auction.service';

@Component({
  selector: 'app-auction-item-edit-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,
    AccountWorkspaceHeaderComponent,
    ImageFieldComponent,
    ButtonModule,
    DateTimePickerModule,
    DropDownListModule,
    NgClass,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './auction-item-edit.page.html',
  styleUrl: './auction-item-edit.page.css',
})
export class AuctionItemEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly auctionService = inject(AuctionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly previewUrl = signal('');
  readonly bidExists = signal(false);
  readonly loadingItem = signal(false);
  readonly bidSummaryReady = signal(false);
  readonly biddingTypes = [
    { Id: true, Bid: 'Silent' },
    { Id: false, Bid: 'Public' },
  ];
  readonly biddingTypeFields = { text: 'Bid', value: 'Id' };
  auctionId = '';
  itemId = '';
  private generatedImageUri = '';
  private base64Image = '';
  private deleteImage = false;

  readonly itemForm = this.fb.nonNullable.group({
    event_id: [''],
    event_type: ['auction'],
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    category: [''],
    sellby: [''],
    image_url: [''],
    imageSet: [false, [Validators.requiredTrue]],
    video_url: [''],
    condition: [''],
    terms: ['', [Validators.required]],
    start_price: [null as number | null, [Validators.required, Validators.min(0)]],
    current_price: [0],
    increment_price: [1, [Validators.min(1)]],
    estimate_price: [0, [Validators.min(0)]],
    reserve_price: [0, [Validators.min(0)]],
    start_datetime: [null as Date | null, [Validators.required]],
    end_datetime: [null as Date | null, [Validators.required]],
    status_state: [''],
    silent: [false],
  });

  ngOnInit(): void {
    this.auctionId = stringValue(this.route.snapshot.paramMap.get('auctionid'));
    this.itemId = stringValue(this.route.snapshot.paramMap.get('auctionitemid'));
    this.itemForm.patchValue({ event_id: this.auctionId });
    if (this.itemId) {
      this.loadAuctionItem();
    }
  }

  showFieldError(
    field:
      | 'name'
      | 'description'
      | 'terms'
      | 'start_datetime'
      | 'end_datetime'
      | 'start_price'
      | 'imageSet',
  ): boolean {
    return showControlError(this.itemForm.controls[field]);
  }

  clickUpload(file: File): void {
    readImageFile(file, (image) => {
      this.base64Image = image.base64;
      this.previewUrl.set(image.dataUrl);
      this.itemForm.controls.imageSet.setValue(true);
      this.deleteImage = false;
    });
  }

  removeImage(event?: Event): void {
    event?.stopPropagation();
    this.base64Image = '';
    this.previewUrl.set('');
    this.itemForm.patchValue({ image_url: '' });
    this.itemForm.controls.imageSet.setValue(false);
    this.deleteImage = true;
    this.selectFile?.clear();
  }

  saveAuctionItem(): void {
    const requestSession = this.sessions.session();
    if (this.saving() || this.loadingItem()) return;
    if (this.itemId && !this.bidSummaryReady()) {
      this.setStatus('error', 'Reload the item to verify its current bids before saving.');
      return;
    }
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId || !this.auctionId) {
      this.setStatus('error', 'No auction context is available.');
      return;
    }
    const value = this.itemForm.getRawValue();
    if (
      !this.previewUrl() ||
      !value.name.trim() ||
      !value.description.trim() ||
      !value.terms.trim()
    ) {
      this.setStatus('error', 'Provide an image, name, description and terms.');
      return;
    }
    if (
      !value.start_datetime ||
      !value.end_datetime ||
      value.end_datetime <= value.start_datetime
    ) {
      this.setStatus('error', 'The end date and time must be after the start.');
      return;
    }
    const auctionItem: Record<string, unknown> = {
      ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
        ? { owner_account_id: organizationId }
        : {}),
      name: value.name,
      description: value.description,
      category: value.category,
      sellby: value.sellby,
      ...channelImageRequest(
        {
          localImage: this.base64Image,
          generatedImage: this.generatedImageUri,
          savedImageUrl: value.image_url,
          deleted: this.deleteImage,
        },
        'image',
      ),
      video_url: value.video_url,
      condition: value.condition,
      terms: value.terms,
      start_price: value.start_price || 0,
      current_price: value.current_price || 0,
      increment_price: value.increment_price || 0,
      estimated_value: value.estimate_price || 0,
      reserve_price: value.reserve_price || 0,
      start_datetime: value.start_datetime,
      end_datetime: value.end_datetime,
      status_state: value.status_state,
      event_id: value.event_id || this.auctionId,
      account_id: organizationId,
      silent: value.silent,
      delete_image: this.deleteImage,
    };
    const request = { auction_item: auctionItem };
    const request$ = this.itemId
      ? this.auctionService.updateOrganizationAuctionItem(
          organizationId,
          this.auctionId,
          this.itemId,
          request,
        )
      : this.auctionService.saveOrganizationAuctionItem(organizationId, this.auctionId, request);
    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: () => {
        this.setStatus(
          'success',
          this.itemId ? 'Auction item updated successfully.' : 'Auction item saved successfully.',
        );
        void this.router.navigate(this.supportRoute(['/auction', this.auctionId, 'auctionitem']), {
          state: { auctionItemSaved: this.itemId ? 'updated' : 'created' },
        });
      },
      error: (error: unknown) => {
        this.setStatus('error', errorMessage(error, 'Unable to save auction item.'));
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private loadAuctionItem(): void {
    const organizationId = this.organizationId();
    if (!organizationId || !this.auctionId) {
      return;
    }
    this.loadingItem.set(true);
    this.bidSummaryReady.set(false);
    this.setStatus('info', 'Loading auction item...');
    this.auctionService
      .getOrganizationAuctionItemDetails(organizationId, this.auctionId, this.itemId)
      .subscribe({
        next: (response) => {
          const item = objectFromApi<AuctionItem>(response, 'auctionItem', 'item');
          this.generatedImageUri = imageS3Uri(item);
          const imageUrl = stringValue(item.image_url ?? item.image_uri ?? item.image);
          this.itemForm.patchValue({
            event_id: stringValue(item.event_id ?? this.auctionId),
            name: stringValue(item.name),
            description: stringValue(item.description),
            category: stringValue(item.category),
            sellby: stringValue(item.sellby),
            image_url: imageUrl,
            imageSet: Boolean(imageUrl),
            video_url: stringValue(item.video_url),
            condition: stringValue(item.condition),
            terms: stringValue(item.terms),
            start_price: numberValue(item.start_price),
            current_price: numberValue(item.current_price),
            increment_price: numberValue(item.increment_price),
            estimate_price: numberValue(item.estimated_value ?? item.estimate_price),
            reserve_price: numberValue(item.reserve_price),
            start_datetime: dateValue(item.start_datetime),
            end_datetime: dateValue(item.end_datetime),
            status_state: stringValue(item.status_state),
            silent: item.silent === true,
          });
          this.previewUrl.set(imageUrl);
          this.loadingItem.set(false);
          this.loadBidSummary();
        },
        error: (error: unknown) => {
          this.loadingItem.set(false);
          this.setStatus('error', errorMessage(error, 'Unable to load auction item.'));
        },
      });
  }

  private loadBidSummary(): void {
    const organizationId = this.organizationId();
    if (!organizationId || !this.auctionId || !this.itemId) {
      return;
    }
    this.auctionService
      .getOrganizationAuctionItemBids(organizationId, this.auctionId, this.itemId)
      .subscribe({
        next: (response) => {
          const summary = objectFromApi<AuctionBidSummary>(response);
          this.bidSummaryReady.set(true);
          this.setStatus('info', '');
          if (numberValue(summary.total_bids) > 0) {
            this.bidExists.set(true);
            this.itemForm.patchValue({
              current_price: numberValue(summary.highest_bid_amount),
            });
          }
        },
        error: (error: unknown) =>
          this.setStatus(
            'error',
            errorMessage(error, 'Unable to verify current bids. Reload before saving.'),
          ),
      });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
