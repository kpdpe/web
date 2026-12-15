import { StoreItemListComponent } from './store-item-list.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { PosterEditorComponent } from '../../shared/poster/poster-editor.component';
import { ChannelGuidedCreationComponent } from '../../shared/ui/channel-guided-creation.component';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { clearImageField } from '../../shared/image-field/read-image-file';
import { showControlError } from '../../shared/forms/control-state';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { stringValue } from '../../shared/forms/value-conversion';
import { ChannelDownloadNoticeComponent } from '../../shared/downloads/channel-download-notice.component';
import { downloadValue } from '../../shared/downloads/download-response';
import { DownloadFallbackComponent } from '../../shared/downloads/download-fallback.component';
import { DownloadCardComponent } from '../../shared/downloads/download-card.component';
import { errorMessage, validationErrorMessage } from '../../core/api/api-error';
import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { CheckBoxSelectionService, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  AssetDownloadService,
  fetchAssetWithFallback,
} from '../../shared/downloads/asset-download.service';
import {
  CodeSnippetDialogComponent,
  DownloadSnippet,
} from '../../shared/downloads/code-snippet-dialog.component';
import { appEnvironment } from '../../core/config/app-environment';
import { confirmAction } from '../../shared/ui/confirm-action';
import { DestroyRef, effect } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, switchMap, finalize, of, tap } from 'rxjs';
import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { Campaign, CampaignService } from '../campaign/campaign.service';
import { arrayFromApi, StoreItem, objectFromApi, Storefront, StoreService } from './store.service';

@Component({
  selector: 'app-store-edit-page',
  imports: [StoreItemListComponent, CampaignSupportBannerComponent,PosterEditorComponent, ChannelGuidedCreationComponent,
    ChannelDownloadNoticeComponent,
    DownloadFallbackComponent,
    DownloadCardComponent,
    RegistrationAdditionalInfoComponent,
    MultiSelectModule,
    CodeSnippetDialogComponent,
    StoreNavigationComponent,
    StoreGuideComponent,
    AccountWorkspaceHeaderComponent,
    ImageFieldComponent,
    ButtonModule,
    DropDownListModule,
    NgClass, NgTemplateOutlet,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
  ],
  providers: [CheckBoxSelectionService],
  templateUrl: './store-edit.page.html',
  styleUrl: './store-edit.page.css',
})
export class StoreEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly guidedExpert = signal(!!this.supportContext?.creationChannel);
  readonly downloadFallbackUrl = signal('');

  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly storeService = inject(StoreService);
  private readonly campaignService = inject(CampaignService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusLocation = signal('page');
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly campaigns = signal<readonly Campaign[]>([]);
  readonly previewUrl = signal('');
  readonly campaignFields = { text: 'name', value: 'campaign_id' };

  private readonly dashboard = inject(HomePageConfigurationService);
  private readonly downloads = inject(AssetDownloadService);
  private readonly destroyRef = inject(DestroyRef);
  readonly section = signal('information');
  readonly items = signal<readonly StoreItem[]>([]);
  readonly importItems = signal<readonly StoreItem[]>([]);
  readonly selectedImportIds = signal<string[]>([]);
  readonly importing = signal(false);
  readonly downloading = signal(false);
  readonly downloadSnippet = signal<DownloadSnippet | null>(null);
  readonly storeOpen = signal(false);
  readonly loaded = signal(false);
  readonly itemsLoaded = signal(false);
  readonly itemFields = { text: 'importLabel', value: 'storefront_item_id' };
  storeId = '';
  private generatedImageUri = '';
  private uploadedImage = '';
  private deleteImage = false;
  private savedCampaign: Campaign | null = null;

  readonly storeForm = this.fb.nonNullable.group({
    storeName: ['', [Validators.required, Validators.pattern(/\S/)]],
    campaign_id: ['', Validators.required],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    image_url: [''],
    open: [false],
    required_additional_info: [false],
  });

  constructor() {
    effect(() => {
      this.sessions.session();
      this.downloadFallbackUrl.set('');
      this.downloadSnippet.set(null);
    });
  }

  ngOnInit(): void {
    this.storeId = stringValue(this.route.snapshot.paramMap.get('storeid'));
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const section = this.route.snapshot.data['channelSection'] ?? params.get('section');
      this.section.set(
        this.storeId && (section === 'import' || section === 'downloads') ? section : 'information',
      );
    });
    this.loaded.set(!this.storeId);
    this.loadCampaigns();
    if (this.storeId) {
      this.loadStore();
      this.storeForm.controls.open.disable();
      this.storeService
        .getOrganizationStoreItems(
          stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()))),
          this.storeId,
        )
        .subscribe({
          next: (response) => {
            this.itemsLoaded.set(true);
            this.items.set(arrayFromApi<StoreItem>(response, 'items', 'storeitems'));
            if (this.items().length) this.storeForm.controls.open.enable();
            else this.storeForm.controls.open.setValue(false);
            this.loadImportItems();
          },
          error: () =>
            this.setStatus(
              'error',
              'Unable to verify store items. Store visibility cannot be changed.',
            ),
        });
    }
  }

  showFieldError(field: 'storeName' | 'description' | 'campaign_id'): boolean {
    return showControlError(this.storeForm.controls[field]);
  }

  goToItems(): void {
    void this.router.navigate(this.supportRoute(['/store/items', this.storeId]));
  }

  clickUpload(file: File): void {
    if (this.statusLocation() === 'image') this.setStatus('info', '');
    readImageFile(
      file,
      (image) => {
        this.uploadedImage = image.base64;
        this.previewUrl.set(image.dataUrl);
        this.deleteImage = false;
      },
      {
        acceptedName: /\.(jpg|jpeg|bmp|gif|png)$/i,
        error: (message) => this.setStatus('error', message, 'image'),
      },
    );
  }

  removeImage(event?: Event): void {
    clearImageField(
      {
        clearUpload: () => {
          this.uploadedImage = '';
        },
        preview: this.previewUrl,
        field: this.storeForm.controls.image_url,
        markDeleted: () => {
          this.deleteImage = true;
        },
        picker: this.selectFile,
      },
      event,
    );
  }

  saveStore(): void {
    const requestSession = this.sessions.session();
    if (this.saving() || !this.loaded() || (this.storeId && !this.itemsLoaded())) return;
    if (this.storeForm.invalid) {
      this.storeForm.markAllAsTouched();
      return;
    }
    const session = this.sessions.session();
    const organizationId = stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
    if (!session || !organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }

    const value = this.storeForm.getRawValue();
    const request = {
          ...(!this.storeId ? { creation_source: 'expert' as const } : {}),
      account_id: session.accountId,
      owner_account_id: organizationId,
      storefront_id: this.storeId || undefined,
      name: value.storeName,
      campaign_id: value.campaign_id || undefined,
      description: value.description,
      ...channelImageRequest(
        {
          localImage: this.uploadedImage,
          generatedImage: this.generatedImageUri,
          savedImageUrl: value.image_url,
          deleted: this.deleteImage,
        },
        'image',
      ),
      delete_image: this.deleteImage,
      require_additional_info: value.required_additional_info,
      open: this.items().length > 0 && value.open,
    };

    const request$ = this.storeId
      ? this.storeService.updateOrganizationStore(this.storeId, request)
      : this.storeService.saveOrganizationStore(request);

    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: (response) => {
        if (!this.storeId && !objectFromApi<Storefront>(response, 'storefront').storefront_id) {
          this.setStatus(
            'error',
            'The server did not confirm store creation. Please check the store list before retrying.',
            'save',
          );
          return;
        }
        this.setStatus(
          'success',
          this.storeId ? 'Store updated successfully.' : 'Store saved successfully.',
          'save',
        );
        void this.router.navigate(this.supportRoute(['/store']), { queryParams: this.supportContext?.creationChannel ? { organization: this.supportContext.value.organization.organization_id } : {} });
      },
      error: (error: unknown) => {
        this.setStatus('error', validationErrorMessage(error, 'Unable to save store.'), 'save');
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  cancel(): void {
    void this.router.navigate(this.supportRoute(['/store']));
  }

  private loadCampaigns(): void {
    const organizationId = stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())));
    if (!organizationId) {
      return;
    }
    this.dashboard.getDashboardInfo(organizationId).subscribe({
      next: (response) => {
        const dashboard = response as typeof response & {
          open_campaigns?: { qrcode_id: string; campaign: string }[];
        };
        const campaigns = (dashboard.open_campaigns ?? []).map((campaign) => ({
          campaign_id: String(campaign.qrcode_id ?? '').trim(),
          name: campaign.campaign,
        }));
        this.campaigns.set(campaigns);
        this.restoreSavedCampaignOption();
        if (!this.storeId && !this.storeForm.controls.campaign_id.value && campaigns.length) {
          const general = campaigns.find(campaign => String(campaign.name || '').trim().toLowerCase() === 'general fund');
          if (general) this.storeForm.controls.campaign_id.setValue(general.campaign_id);
        }
      },
      error: () => this.setStatus('error', 'Unable to load campaign associations. Please retry.'),
    });
  }

  private loadStore(): void {
    const organizationId = stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())));
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    this.setStatus('info', 'Loading store...');
    this.storeService.getOrganizationStoreDetails(organizationId, this.storeId).subscribe({
      next: (response) => {
        const store = objectFromApi<Storefront>(response, 'store', 'storefront');
        if (!store.storefront_id && !store.name && !store.storeName) {
          this.setStatus(
            'error',
            'Store details were not returned. Please return to the store list.',
          );
          return;
        }
        this.generatedImageUri = imageS3Uri(store);
        const imageUrl = stringValue(store.image_url ?? store.image_uri ?? store.image);
        this.storeForm.patchValue({
          storeName: stringValue(store.name ?? store.storeName),
          campaign_id: stringValue(store.campaign_id).trim(),
          description: stringValue(store.description),
          image_url: imageUrl,
          open: store.open === true && (!this.itemsLoaded() || this.items().length > 0),
          required_additional_info: store.require_additional_info === true,
        });
        this.savedCampaign = store.campaign_id?.trim()
          ? {
              campaign_id: store.campaign_id.trim(),
              name: store.campaign || store.campaign_id.trim(),
            }
          : null;
        this.restoreSavedCampaignOption();
        this.loaded.set(true);
        this.storeOpen.set(store.open === true);
        this.previewUrl.set(imageUrl);
        this.setStatus('info', '');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load store.')),
    });
  }

  storeUrl(): string {
    return (
      appEnvironment.campaignSiteUrl +
      '/shop/' +
      encodeURIComponent(this.storeId) +
      '?organizationid=' +
      encodeURIComponent(stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()))))
    );
  }

  loadImportItems(): void {
    this.storeService
      .getAllOrganizationStoreItems(stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()))))
      .subscribe({
        next: (response) => {
          const existing = new Set(this.items().map((item) => item.storefront_item_id));
          this.importItems.set(
            arrayFromApi<StoreItem>(response, 'items', 'storeitems')
              .filter((item) => !existing.has(item.storefront_item_id))
              .map((item) => ({
                ...item,
                importLabel: `${item.name || ''} - ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(item.price ?? item.amount ?? 0))}`,
              })),
          );
        },
        error: (error) =>
          this.setStatus('error', errorMessage(error, 'Unable to load items for import.')),
      });
  }

  importSelectedItems(): void {
    if (this.importing() || !this.storeId || !this.selectedImportIds().length) return;
    this.importing.set(true);
    this.storeService
      .importOrganizationStoreItems(this.storeId, {
        storefront_item_ids: this.selectedImportIds(),
      })
      .pipe(finalize(() => this.importing.set(false)))
      .subscribe({
        next: () => {
          this.selectedImportIds.set([]);
          this.refreshItems();
          this.setStatus('success', 'Store items imported successfully.', 'import');
        },
        error: (error) =>
          this.setStatus('error', errorMessage(error, 'Unable to import store items.'), 'import'),
      });
  }

  refreshItems(): void {
    this.storeService
      .getOrganizationStoreItems(
        stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()))),
        this.storeId,
      )
      .subscribe({
        next: (response) => {
          this.items.set(arrayFromApi<StoreItem>(response, 'items', 'storeitems'));
          if (this.items().length) this.storeForm.controls.open.enable();
          else {
            this.storeForm.controls.open.setValue(false);
            this.storeForm.controls.open.disable();
          }
          this.loadImportItems();
        },
        error: (error) =>
          this.setStatus('error', errorMessage(error, 'Unable to refresh store items.'), 'grid'),
      });
  }

  async deleteItem(item: StoreItem): Promise<void> {
    if (!item.storefront_item_id || !(await confirmAction('Delete this store item?'))) return;
    this.storeService.deleteOrganizationStoreItem(this.storeId, item.storefront_item_id).subscribe({
      next: () => {
        this.refreshItems();
        this.setStatus('success', 'Store item deleted successfully.', 'grid');
      },
      error: (error) =>
        this.setStatus('error', errorMessage(error, 'Unable to delete store item.'), 'grid'),
    });
  }

  download(kind: 'qrcode' | 'block'): void {
    if (this.downloading() || !this.storeId || !this.loaded()) return;
    const session = this.sessions.session();
    const storeId = this.storeId;
    const currentContext = () => session === this.sessions.session() && storeId === this.storeId;
    this.downloadFallbackUrl.set('');
    this.downloading.set(true);
    this.campaignService
      .getOrganizationDownload(
        stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()))),
        kind === 'qrcode' ? 'store' : 'store_block',
        this.storeId,
      )
      .pipe(
        switchMap((response) => {
          if (!currentContext()) return EMPTY;
          const value = downloadValue(response, kind === 'block' ? 'html' : 'qrcode');
          if (!value.trim()) throw new Error('The server did not return a download.');
          if (kind === 'block') {
            this.downloadSnippet.set({ code: value, filename: 'store_block' });
            return of(null);
          }
          return fetchAssetWithFallback(this.downloads, value, {
            isCurrent: currentContext,
            onFallback: (url) => {
              this.downloadFallbackUrl.set(url);
              this.setStatus('info', 'If the file opens in your browser, save it from there.', 'download');
            },
          }).pipe(
            tap((blob) => {
              if (!currentContext()) return;
              this.downloads.save(blob, 'qrcode');
              this.setStatus('success', 'QR code downloaded.', 'download');
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.downloading.set(false)),
      )
      .subscribe({
        error: (error) =>
          this.setStatus('error', errorMessage(error, 'Unable to download store asset.'), 'download'),
      });
  }

  private restoreSavedCampaignOption(): void {
    if (
      this.savedCampaign &&
      !this.campaigns().some((campaign) => campaign.campaign_id === this.savedCampaign!.campaign_id)
    ) {
      this.campaigns.update((campaigns) => [...campaigns, this.savedCampaign!]);
    }
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string, location = 'page'): void {
    this.statusLocation.set(location);
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
