import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { clearImageField } from '../../shared/image-field/read-image-file';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { numberValue, stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, RafflePrize, RaffleService } from './raffle.service';

@Component({
  selector: 'app-raffle-prize-edit-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,
    AccountWorkspaceHeaderComponent,
    ImageFieldComponent,
    ButtonModule,
    NgClass,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './raffle-prize-edit.page.html',
  styleUrl: './raffle-prize-edit.page.css',
})
export class RafflePrizeEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly raffleService = inject(RaffleService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly previewUrl = signal('');
  raffleId = '';
  prizeId = '';
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;

  readonly prizeForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    sponsored_by: [''],
    disclaimer: [''],
    prize_value: [0, [Validators.required, Validators.min(0)]],
    quantity: [1, [Validators.required, Validators.min(1)]],
    image_url: [''],
    video_url: [''],
  });

  ngOnInit(): void {
    this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));
    this.prizeId = stringValue(this.route.snapshot.paramMap.get('raffleprizeid'));
    if (this.prizeId) {
      this.loadPrize();
    }
  }

  showFieldError(field: 'name' | 'description'): boolean {
    return showControlError(this.prizeForm.controls[field]);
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
        field: this.prizeForm.controls.image_url,
        markDeleted: () => {
          this.deleteImage = true;
        },
        picker: this.selectFile,
      },
      event,
    );
  }

  savePrize(): void {
    const requestSession = this.sessions.session();
    if (this.saving()) return;
    if (this.prizeForm.invalid) {
      this.prizeForm.markAllAsTouched();
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId || !this.raffleId) {
      this.setStatus('error', 'No raffle context is available.');
      return;
    }
    if (!this.previewUrl()) {
      this.setStatus('error', 'Upload an image for this prize before saving.');
      return;
    }
    const value = this.prizeForm.getRawValue();
    const request = {
      event_id: this.raffleId,
      owner_account_id: organizationId,
      ...(this.prizeId ? { raffle_prize_id: this.prizeId } : {}),
      raffle_prize: {
        name: value.name.trim(),
        description: value.description.trim(),
        sponsored_by: value.sponsored_by.trim(),
        disclaimer: value.disclaimer.trim(),
        prize_value: value.prize_value,
        quantity: value.quantity,
        video_url: value.video_url.trim(),
        ...channelImageRequest(
          {
            localImage: this.uploadedImage,
            generatedImage: this.generatedImageUri,
            savedImageUrl: value.image_url,
            deleted: this.deleteImage,
          },
          'image',
          null,
        ),
      },

    };
    const request$ = this.prizeId
      ? this.raffleService.updateOrganizationRafflePrize(
          organizationId,
          this.raffleId,
          this.prizeId,
          request,
        )
      : this.raffleService.saveOrganizationRafflePrize(organizationId, this.raffleId, request);
    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: () => {
        this.setStatus(
          'success',
          this.prizeId ? 'Raffle prize updated successfully.' : 'Raffle prize saved successfully.',
        );
        void this.router.navigate(this.supportRoute(['/raffle', this.raffleId, 'prizes']), {
          state: { rafflePrizeSaveResult: this.prizeId ? 'updated' : 'created' },
        });
      },
      error: (error: unknown) => {
        this.setStatus('error', errorMessage(error, 'Unable to save raffle prize.', true));
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private loadPrize(): void {
    const organizationId = this.organizationId();
    if (!organizationId || !this.raffleId) {
      this.setStatus('error', 'No raffle context is available.');
      return;
    }
    this.raffleService
      .getOrganizationRafflePrizeDetails(organizationId, this.raffleId, this.prizeId)
      .subscribe({
        next: (response) => {
          const prize = objectFromApi<RafflePrize>(response, 'rafflePrize', 'prize');
          this.generatedImageUri = imageS3Uri(prize);
          const imageUrl = stringValue(prize.image_url ?? prize.image_uri ?? prize.image);
          this.prizeForm.patchValue({
            name: stringValue(prize.name),
            description: stringValue(prize.description),
            sponsored_by: stringValue(prize.sponsored_by),
            disclaimer: stringValue(prize.disclaimer),
            prize_value: numberValue(prize.prize_value),
            quantity: numberValue(prize.quantity),
            image_url: imageUrl,
            video_url: stringValue(prize.video_url),
          });
          this.previewUrl.set(imageUrl);
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load raffle prize.')),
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
