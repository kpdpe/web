import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { PodProduct } from './store-pod-publishing';
import { confirmAction } from '../../shared/ui/confirm-action';

import { firstValueFrom } from 'rxjs';

import { PodItemDetails } from './store-pod-publishing';

import { StorePodPublisherComponent } from './store-pod-publisher.component';

import { DestroyRef } from '@angular/core';

import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';

import { Subscription, Observable, defer, of, map } from 'rxjs';

import { fulfillmentMappings, printOnDemandProduct, providerName, PrintOnDemandProduct, PrintOnDemandMapping, PrintOnDemandOptions } from './store-print-on-demand';

import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';

import { saveChannelRequest } from '../../shared/forms/channel-editor';

import { sessionMatches } from '../../core/auth/auth-session.service';

import { clearImageField } from '../../shared/image-field/read-image-file';

import { loadRecords } from '../../shared/ui/load-records';

import { showControlError } from '../../shared/forms/control-state';

import { readImageFile } from '../../shared/image-field/read-image-file';

import { stringValue } from '../../shared/forms/value-conversion';

import { errorMessage } from '../../core/api/api-error';

import { StoreNavigationComponent } from './store-navigation.component';

import { StoreGuideComponent } from './store-guide.component';

import { organizationIdFor } from '../../core/auth/auth-session.service';

import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { GridModule } from '@syncfusion/ej2-angular-grids';

import { ImageFieldComponent } from '../../shared/image-field/image-field.component';

import { NgClass, NgTemplateOutlet } from '@angular/common';

import { computed, Component, OnInit, ViewChild, inject, signal } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';

import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';

import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import { AuthSessionService } from '../../core/auth/auth-session.service';

import {

  arrayFromApi,

  objectFromApi,

  StoreAttribute,

  StoreItem,
  StoreListingDraft,

  StoreService,

} from './store.service';



@Component({

  selector: 'app-store-item-edit-page',

  imports: [CampaignSupportBannerComponent,

    StorePodPublisherComponent,

    StoreNavigationComponent,

    StoreGuideComponent,

    AccountWorkspaceHeaderComponent,

    GridModule,

    ImageFieldComponent,

    ButtonModule,

    DropDownListModule,

    NgClass, NgTemplateOutlet,

    NumericTextBoxModule,

    ReactiveFormsModule,

    RouterLink,

    SwitchModule,

    TextBoxModule,

  ],

  templateUrl: './store-item-edit.page.html',

  styleUrl: './store-item-edit.page.css',

})

export class StoreItemEditPage implements OnInit {
  sellingPriceLabel(): string {
    if (this.podEnabled() && !this.hadPodMapping && this.podPublisher?.marginMode() && !this.podPublisher.quoteCurrent())
      return 'Awaiting estimate';
    const value = this.storeForm.controls.price.value;
    return typeof value === 'number' && Number.isFinite(value)
      ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
      : 'Enter a selling price';
  }
  private fulfillmentListings: { inventory?: StoreListingDraft; pod?: StoreListingDraft } = {};

  acceptPodPreview(url: string): void {
    if (this.podEnabled()) this.previewUrl.set(url);
    else if (this.fulfillmentListings.pod) this.fulfillmentListings.pod.previewUrl = url;
  }

  private captureListing(): StoreListingDraft {
    const value = this.storeForm.getRawValue();
    return {
      name: value.name, description: value.description, price: value.price, image_url: value.image_url,
      previewUrl: this.previewUrl(), uploadedImage: this.uploadedImage,
      uploadedImageType: this.uploadedImageType, deletedImage: this.deleteImage,
      generatedImageUri: this.generatedImageUri, manualImage: this.manualImage,
      dirtyFields: Object.entries(this.storeForm.controls).filter(([, control]) => control.dirty).map(([key]) => key),
    };
  }

  private restoreListing(listing?: StoreListingDraft): void {
    this.storeForm.patchValue({ name: listing?.name ?? '', description: listing?.description ?? '',
      price: listing?.price ?? 1, image_url: listing?.image_url ?? '' });
    for (const key of ['name', 'description', 'price', 'image_url'] as const) {
      const control = this.storeForm.controls[key];
      control.markAsUntouched();
      if (listing?.dirtyFields.includes(key)) control.markAsDirty();
      else control.markAsPristine();
    }
    this.previewUrl.set(listing?.previewUrl || (listing?.uploadedImage
      ? `data:${listing.uploadedImageType};base64,${listing.uploadedImage}` : listing?.image_url ?? ''));
    this.uploadedImage = listing?.uploadedImage ?? '';
    this.uploadedImageType = listing?.uploadedImageType ?? 'image/png';
    this.deleteImage = listing?.deletedImage ?? false;
    this.generatedImageUri = listing?.generatedImageUri ?? '';
    this.manualImage = listing?.manualImage ?? false;
    this.catalogDetailsNote.set('');
  }
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();

  readonly attributeGridRows = computed(() =>

    this.selectedAttributes().map((attribute, editIndex) => ({

      ...attribute,

      editIndex,

    })),

  );

  @ViewChild('selectFile') private readonly selectFile?: ImageFieldComponent;



  private readonly fb = inject(FormBuilder);

  private readonly sessions = inject(AuthSessionService);

  private readonly storeService = inject(StoreService);

  private readonly route = inject(ActivatedRoute);

  private readonly router = inject(Router);



  readonly statusLocation = signal('page');
  readonly statusMessage = signal('');

  readonly statusType = signal<'info' | 'error' | 'success'>('info');

  readonly saving = signal(false);

  readonly loaded = signal(true);

  readonly previewUrl = signal('');

  readonly attributes = signal<readonly StoreAttribute[]>([]);

  readonly selectedAttributes = signal<readonly StoreAttribute[]>([]);

  readonly attributeFields = {

    text: 'name',

    value: 'storefront_item_attribute_id',

  };



  storeId = '';

  storeItemId = '';

  private generatedImageUri = '';

  readonly catalogDetailsNote = signal('');
  private manualImage = false;
  private uploadedImage = '';

  private deleteImage = false;

  private uploadedImageType = 'image/png';



  readonly storeForm = this.fb.nonNullable.group({

    name: ['', [Validators.required, Validators.pattern(/\S/)]],

    price: [1, [Validators.required, Validators.min(1)]],

    description: ['', [Validators.required, Validators.pattern(/\S/)]],

    image_url: [''],

    has_attributes: [false],

    manage_inventory: [false],

    required_shipping_address: [false],

  });



  readonly podSellingPrice = toSignal(this.storeForm.controls.price.valueChanges, { initialValue: this.storeForm.controls.price.value });



  @ViewChild(StorePodPublisherComponent) podPublisher?: StorePodPublisherComponent;

  readonly podVisited = signal(false);

  readonly restoredPodDraft = signal<{ templateId: string; variantId: string; artwork: string } | null>(null);

  private editorDraftId = '';

  private allowExit = false;

  private editorChanged = false;

  readonly podEnabled = signal(false);

  readonly podMappings = signal<readonly PrintOnDemandMapping[]>([]);

  readonly podCountry = signal('US');

  readonly podOptions = signal<PrintOnDemandOptions | null>(null);

  readonly podPreviewLoading = signal(false);

  readonly podPreviewMessage = signal('');

  readonly providerLabel = providerName;

  private readonly destroyRef = inject(DestroyRef);

  private podPreviewRequest?: Subscription;

  private podPreviewRevision = 0;

  private savedPodMapping = '';

  hadPodMapping = false;

  private loadedOrganizationId = '';

  private localFulfillmentSettings?: { has_attributes: boolean; manage_inventory: boolean; required_shipping_address: boolean };



  readonly podLocked = signal(false);

  private podDraftKey = crypto.randomUUID();

  podDraftId = '';

  resetRejectedPodDraft(): void {
    this.podDraftId = '';
    this.podDraftKey = crypto.randomUUID();
    void this.router.navigate([], { relativeTo: this.route, queryParams: { podDraft: null }, queryParamsHandling: 'merge', replaceUrl: true });
  }



  readonly preparePodItem = (): Observable<string> => defer(() => {

    if (!this.loaded() || !this.organizationId() ||

        (this.loadedOrganizationId && this.loadedOrganizationId !== this.organizationId())) {

      throw new Error('Reopen the item in your current organization before publishing.');

    }

    if (this.podDraftId) return of(this.podDraftId);

    const details = this.storeForm.getRawValue();

    if (!details.name.trim() || !details.description.trim() || !Number.isFinite(details.price) || details.price < 1 || !this.previewUrl()) {

      this.storeForm.markAllAsTouched();

      throw new Error('Complete the item name, price, description and storefront image before publishing.');

    }

    if (this.storeItemId) {

      if (this.storeForm.dirty || this.uploadedImage || this.deleteImage) {

        throw new Error('Save the item details before publishing. Turn off print on demand temporarily to save an existing item.');

      }

      return of(this.storeItemId);

    }

    if (!this.storeId) throw new Error('Store ID is missing. Reopen the Store.');

    const value = this.storeForm.getRawValue();

    const requestSession = this.sessions.session();

    return this.storeService.createPodDraft(this.storeId, {

      draft_key: this.podDraftKey,
      preview_id: this.podPublisher?.preview()?.preview_id,
      image_index: this.podPublisher?.previewImageIndex() ?? 0,

      name: value.name,

      price: value.price,

      description: value.description,

      ...channelImageRequest({ localImage: this.uploadedImage, generatedImage: this.generatedImageUri,

        savedImageUrl: value.image_url, deleted: this.deleteImage }, 'image'),

    }).pipe(map(result => {

      if (!requestSession || !sessionMatches(requestSession, this.sessions.session())) {

        throw new Error('Your account changed. Reopen the Store.');

      }

      this.podDraftId = result.storefront_item_id;

      void this.router.navigate([], { relativeTo: this.route, queryParams: { podDraft: this.podDraftId }, queryParamsHandling: 'merge', replaceUrl: true });

      return result.storefront_item_id;

    }));

  });



  lockPodDetails(locked: boolean): void {

    this.podLocked.set(locked);

    for (const control of [this.storeForm.controls.name, this.storeForm.controls.price, this.storeForm.controls.description]) {

      if (locked) control.disable();

      else control.enable();

    }

  }



  restorePodDetails(item: PodItemDetails): void {

    if (!this.podDraftId || this.storeItemId) return;

    this.storeForm.patchValue({ name: item.name, description: item.description, price: item.price, image_url: item.image_url });

    this.previewUrl.set(item.image_url);

    this.storeForm.markAsPristine();

  }



  private async retireDraft(): Promise<boolean> {
    const id = this.editorDraftId;
    if (!id) return true;
    this.editorDraftId = '';
    try {
      const result = await firstValueFrom(this.storeService.deleteItemEditorDraft(this.storeId, id));
      return result.status === 'deleted';
    } catch { return false; }
  }

  podPublished(itemId: string): void {
    this.storeItemId = itemId;
    this.podDraftId = '';
    this.restoredPodDraft.set(null);
    this.storeForm.markAsPristine();
    this.editorChanged = false;
    this.allowExit = true;
    this.setStatus('success', 'Your merchandise is published.');
    const finish = (removed: boolean) => this.router.navigate(
      this.supportRoute(['/store', this.storeId, 'item', 'edit', itemId]),
      removed ? { replaceUrl: true } : { replaceUrl: true, queryParams: { draftCleanup: 'failed' } });
    if (this.editorDraftId) void this.retireDraft().then(finish);
    else void finish(true);
  }



  setPodEnabled(enabled: boolean): void {

    if (this.saving() || this.podLocked()) return;

    const controls = this.storeForm.controls;

    if (enabled && !this.podEnabled()) {

      this.localFulfillmentSettings = {

        has_attributes: controls.has_attributes.value,

        manage_inventory: controls.manage_inventory.value,

        required_shipping_address: controls.required_shipping_address.value,

      };

      this.storeForm.patchValue({ has_attributes: false, manage_inventory: false, required_shipping_address: true });

      controls.has_attributes.disable();

      controls.manage_inventory.disable();

      controls.required_shipping_address.disable();

      if (!this.podMappings().length) this.podMappings.set([{ provider: 'printful', variantId: '' }]);

    } else if (!enabled && this.podEnabled()) {

      controls.has_attributes.enable();

      controls.manage_inventory.enable();

      controls.required_shipping_address.enable();

      if (this.localFulfillmentSettings) this.storeForm.patchValue(this.localFulfillmentSettings);

    }

    if (enabled) this.podVisited.set(true);

    this.podEnabled.set(enabled);

    this.clearPodPreview();

  }



  addPodMapping(): void {

    if (this.saving()) return;

    this.podMappings.update(rows => [...rows, { provider: '', variantId: '' }]);

    this.clearPodPreview();

  }



  updatePodMapping(index: number, key: 'provider' | 'variantId', value: string): void {

    if (this.saving()) return;

    this.podMappings.update(rows => rows.map((row, current) => current === index ? { ...row, [key]: value } : row));

    this.clearPodPreview();

  }



  removePodMapping(index: number): void {

    if (this.saving()) return;

    this.podMappings.update(rows => rows.filter((_, current) => current !== index));

    this.clearPodPreview();

  }



  setPodCountry(value: string): void {

    this.podCountry.set(value);

    this.clearPodPreview();

  }



  canPreviewPod(): boolean {

    if (!this.storeItemId || !this.podEnabled() || this.loadedOrganizationId !== this.organizationId()) return false;

    try {

      return JSON.stringify(printOnDemandProduct(this.podMappings())) === this.savedPodMapping;

    } catch {

      return false;

    }

  }



  previewPodOptions(): void {

    if (!this.canPreviewPod() || this.saving()) return;

    this.clearPodPreview();

    const country = this.podCountry().trim().toUpperCase();

    if (!/^[A-Z]{2}$/.test(country)) {

      this.podPreviewMessage.set('Enter a two-letter destination country code, such as US or GB.');

      return;

    }

    const requestSession = this.sessions.session();

    const revision = this.podPreviewRevision;

    const current = () => revision === this.podPreviewRevision && requestSession !== null && sessionMatches(requestSession, this.sessions.session());

    this.podPreviewLoading.set(true);

    this.podPreviewRequest = this.storeService.getPrintOnDemandOptions(this.organizationId(), this.storeItemId, country)

      .pipe(takeUntilDestroyed(this.destroyRef))

      .subscribe({

        next: response => {

          if (!current()) { this.podPreviewLoading.set(false); return; }

          this.podOptions.set(response);

          this.podPreviewLoading.set(false);

        },

        error: error => {

          this.podPreviewLoading.set(false);

          if (current()) this.podPreviewMessage.set(errorMessage(error, 'Unable to check availability. Please retry.'));

        },

      });

  }



  private clearPodPreview(): void {

    this.podPreviewRevision++;

    this.podPreviewRequest?.unsubscribe();

    this.podPreviewLoading.set(false);

    this.podOptions.set(null);

    this.podPreviewMessage.set('');

  }





  ngOnInit(): void {

    this.storeId = stringValue(this.route.snapshot.paramMap.get('storeid'));

    this.storeItemId = stringValue(this.route.snapshot.paramMap.get('storeitemid'));

    this.loadAttributes();

    const editorDraft = this.route.snapshot.queryParamMap?.get('editorDraft');

    if (editorDraft && !this.storeItemId) void this.restoreEditorDraft(editorDraft);

    this.podDraftId = stringValue(this.route.snapshot.queryParamMap?.get('podDraft'));

    if (this.podDraftId && !this.storeItemId) {

      this.setPodEnabled(true);

      this.lockPodDetails(true);

    }

    if (this.storeItemId) {

      this.loaded.set(false);

      this.loadStoreItem();

    }

  }



  showFieldError(field: 'name' | 'price' | 'description'): boolean {

    return showControlError(this.storeForm.controls[field]);

  }



  selectAttribute(event: { value?: unknown }): void {

    if (this.saving() || this.selectedAttributes().length >= 2) return;

    const id = stringValue(event.value);

    const attribute = this.attributes().find(

      (item) =>

        stringValue(item.storefront_item_attribute_id ?? item.attribute_id ?? item.id) === id,

    );

    if (

      !attribute ||

      this.selectedAttributes().some((item) => attributeKey(item) === attributeKey(attribute))

    ) {

      return;

    }

    this.editorChanged = true;

    this.selectedAttributes.set([...this.selectedAttributes(), JSON.parse(JSON.stringify(attribute))]);

  }



  editingAttribute: number | null = null;

  readonly showAllInventory = signal(false);

  readonly inventoryCounts = signal<Record<string, number>>({});

  readonly inventoryRows = computed(() => {

    let rows: { key_values: { key: string; value: string }[]; fallback: number }[] = [{ key_values: [], fallback: 0 }];

    for (const attribute of this.selectedAttributes()) rows = rows.flatMap(row => (attribute.fields ?? attribute.attribute_fields ?? []).filter(field => field.available).map(field => ({ key_values: [...row.key_values, { key: attribute.name || '', value: field.label || '' }], fallback: field.number_on_hand || 0 })));

    return rows.filter(row => row.key_values.length).map(row => {

      const key = JSON.stringify(row.key_values);

      return { key, key_values: row.key_values, label: row.key_values.map(field => field.value).join(' / '), threshold: 0, number_on_hand: this.inventoryCounts()[key] ?? (this.selectedAttributes().length === 1 ? row.fallback : 0) };

    });

  });

  readonly visibleInventoryRows = computed(() => this.showAllInventory() ? this.inventoryRows() : this.inventoryRows().slice(0, 4));

  setInventory(key: string, value: number | null): void { if (!this.saving()) this.editorChanged = true; if (!this.saving()) this.inventoryCounts.update(counts => ({ ...counts, [key]: value ?? 0 })); }

  renameAttribute(index: number, value: string): void {

    if (this.saving() || !value.trim()) return;

    const previous = this.selectedAttributes()[index]?.name;

    const counts = { ...this.inventoryCounts() };

    for (const row of this.inventoryRows()) counts[JSON.stringify(row.key_values.map(field => field.key === previous ? { ...field, key: value.trim() } : field))] = row.number_on_hand;

    this.inventoryCounts.set(counts);

    this.selectedAttributes.update(attributes => attributes.map((attribute, i) => i === index ? { ...attribute, name: value.trim() } : attribute));

  }



  updateAttributeField(

    attributeIndex: number,

    fieldIndex: number,

    key: 'available' | 'number_on_hand',

    value: boolean | number,

  ): void {

    this.editorChanged = true;

    this.selectedAttributes.update((attributes) =>

      attributes.map((attribute, index) =>

        index !== attributeIndex

          ? attribute

          : {

              ...attribute,

              fields: (attribute.fields ?? attribute.attribute_fields ?? []).map(

                (field, current) => (current === fieldIndex ? { ...field, [key]: value } : field),

              ),

            },

      ),

    );

  }



  async removeAttribute(index: number): Promise<void> {
    if (this.saving() || !this.selectedAttributes()[index]) return;
    const confirmed = await confirmAction('Remove this attribute? This also removes its variants and inventory settings.',);
    if (!confirmed) return;
    this.editorChanged = true;
    this.selectedAttributes.set(this.selectedAttributes().filter((_, itemIndex) => itemIndex !== index),);
  }



  clickUpload(file: File): void {
    this.manualImage = true;

    if (this.podLocked() || this.saving()) return;

    if (!/\.(jpe?g|png|webp)$/i.test(file.name) || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 3 * 1024 * 1024) {

      this.setStatus('error', 'Choose a JPG, PNG or WebP image up to 3 MiB.', 'image');

      return;

    }

    this.editorChanged = true;

    if (this.statusLocation() === 'image') this.setStatus('info', '');
    readImageFile(

      file,

      (image) => {

        this.uploadedImage = image.base64;

        this.uploadedImageType = file.type;

        this.previewUrl.set(image.dataUrl);

        this.deleteImage = false;

      },

      {

        acceptedName: /\.(jpg|jpeg|png|webp)$/i,

        error: (message) => this.setStatus('error', message, 'image'),

      },

    );

  }



  removeImage(event?: Event): void {
    this.manualImage = true;

    if (this.podLocked()) return;

    this.editorChanged = true;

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



  saveStoreItem(): void {

    const requestSession = this.sessions.session();

    if (this.saving() || !this.loaded() || this.podLocked()) return;

    if (this.podEnabled() && !this.hadPodMapping) {

      this.setStatus('error', 'Use Publish Merchandise to attach artwork and fulfillment before saving this item.', 'save');

      return;

    }

    if (this.loadedOrganizationId && this.loadedOrganizationId !== this.organizationId()) {

      this.setStatus('error', 'Your organization changed. Reopen the item before saving.', 'save');

      return;

    }

    let fulfillment: PrintOnDemandProduct | undefined;

    try {

      fulfillment = this.podEnabled() ? printOnDemandProduct(this.podMappings()) :

        (this.hadPodMapping ? { variants: {} } : undefined);

    } catch (error) {

      this.setStatus('error', error instanceof Error ? error.message : 'Check the fulfillment mappings.', 'save');

      return;

    }

    if (!this.previewUrl()) {

      this.setStatus('error', 'An item image is required.', 'image');

      return;

    }

    if (

      this.storeForm.controls.has_attributes.value &&

      (this.selectedAttributes().length < 1 || this.selectedAttributes().length > 2)

    ) {

      this.setStatus('error', 'Select one or two item attributes.', 'inventory');

      return;

    }

    if (this.storeForm.invalid) {

      this.storeForm.markAllAsTouched();

      return;

    }

    if (!this.storeId) {

      this.setStatus('error', 'Store id is missing.', 'save');

      return;

    }

    const value = this.storeForm.getRawValue();

    if (

      value.has_attributes &&

      this.selectedAttributes().some(

        (attribute) =>

          !(attribute.fields ?? attribute.attribute_fields ?? []).some((field) => field.available),

      )

    ) {

      this.setStatus('error', 'Select at least one available field for each attribute.', 'inventory');

      return;

    }

    if (value.manage_inventory && this.inventoryRows().some(row => !Number.isInteger(row.number_on_hand) || row.number_on_hand < 0)) { this.setStatus('error', 'Enter nonnegative whole-number inventory.', 'inventory'); return; }

    const item = {

      ...(fulfillment ? { print_on_demand: fulfillment } : {}),

      storefront_id: this.storeId,

      minimum_allow: 0,

      maximum_allow: 0,

      // Backend reads the item-level total; per-variant counts ride in
      // inventory_field_items below (GIVE-3098).
      number_on_hand: value.has_attributes && value.manage_inventory
        ? this.inventoryRows().reduce((sum, row) => sum + (row.number_on_hand || 0), 0)
        : 0,

      storefront_item_id: this.storeItemId || undefined,

      name: value.name,

      price: value.price,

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

      has_attributes: value.has_attributes,

      manage_inventory: value.has_attributes && value.manage_inventory,

      require_shipping_address: value.required_shipping_address,

      inventory_field_items: value.has_attributes && value.manage_inventory ? this.inventoryRows().map(({ key, label, ...row }) => row) : [],

      storefront_item_attributes: value.has_attributes

        ? this.selectedAttributes().map((attribute) => ({

            ...attribute,

            fields: (attribute.fields ?? attribute.attribute_fields ?? []).map((field) => {
              if (!value.manage_inventory || this.selectedAttributes().length !== 1) return field;
              const row = this.inventoryRows().find((r) => r.key_values[0]?.value === field.label);
              return row ? { ...field, number_on_hand: row.number_on_hand } : field;
            }),

          }))

        : [],

    };



    const request = {

      storefront_id: this.storeId,

      owner_account_id: this.organizationId(),

      storefront_items: [item],

    };

    const request$ = this.storeItemId

      ? this.storeService.updateOrganizationStoreItem(this.storeId, request)

      : this.storeService.saveOrganizationStoreItem(this.storeId, request);



    saveChannelRequest({

      saving: this.saving,

      request: () => request$,

      next: () => {

        this.setStatus(

          'success',

          this.storeItemId ? 'Store item updated successfully.' : 'Store item saved successfully.',
          'save',

        );

        this.allowExit = true;

        const finish = (removed: boolean) => this.router.navigate(this.supportRoute(['/store/items', this.storeId]),
          removed ? {} : { queryParams: { draftCleanup: 'failed' } });
        if (this.editorDraftId) void this.retireDraft().then(finish);
        else void finish(true);

      },

      error: (error: unknown) => {

        this.setStatus('error', storeItemSaveErrorMessage(error), 'save');

      },

      current: () =>

        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),

    });

  }



  private loadAttributes(): void {

    const organizationId = this.organizationId();

    if (!organizationId) {

      return;

    }

    loadRecords({

      request: () => this.storeService.getOrganizationStoreAttributes(organizationId),

      rows: this.attributes,

      map: (response) =>

        arrayFromApi<StoreAttribute>(

          response,

          'storeItemAttributesList',

          'attributes',

          'storeitemattributes',

        ),

      failure: 'Unable to load item attributes. Please retry.',

      status: (type, message) => this.setStatus(type, message),

      current: () => organizationId === this.organizationId(),

    });

  }



  private loadStoreItem(): void {

    const organizationId = this.organizationId();

    if (!organizationId) {

      this.setStatus('error', 'No organization context is available.');

      return;

    }

    this.setStatus('info', 'Loading store item...');

    this.storeService.getOrganizationStoreItemDetails(organizationId, this.storeItemId).subscribe({

      next: (response) => {

        if (organizationId !== this.organizationId()) return;

        this.loadedOrganizationId = organizationId;

        const item = objectFromApi<StoreItem>(response, 'storeItem', 'storeitem', 'item');

        this.generatedImageUri = imageS3Uri(item);

        const imageUrl = stringValue(item.image_url ?? item.image_uri ?? item.image);

        if (!item.name) {

          this.setStatus('error', 'Details were not returned. Please return to the list.');

          return;

        }

        this.loaded.set(true);

        this.storeForm.patchValue({

          name: stringValue(item.name),

          price: Number(item.price ?? item.amount ?? 0.01),

          description: stringValue(item.description),

          image_url: imageUrl,

          has_attributes: item.has_attributes === true,

          manage_inventory: item.manage_inventory === true,

          required_shipping_address:

            item.require_shipping_address === true || item.required_shipping_address === true,

        });

        const mappings = fulfillmentMappings(item.print_on_demand);

        this.podMappings.set(mappings);

        this.hadPodMapping = mappings.length > 0;

        this.setPodEnabled(this.hadPodMapping);

        try {

          this.savedPodMapping = mappings.length ? JSON.stringify(printOnDemandProduct(mappings)) : '';

        } catch {

          this.savedPodMapping = '';

        }

        const selected = Array.isArray(item.attributes)

          ? item.attributes

          : Array.isArray(item.storefront_item_attributes)

            ? item.storefront_item_attributes

            : [];

        this.selectedAttributes.set(selected as readonly StoreAttribute[]);

        const inventory = (item as unknown as { inventory_field_items?: { key_values: { key: string; value: string }[]; number_on_hand: number }[] }).inventory_field_items || [];

        this.inventoryCounts.set(Object.fromEntries(inventory.map(row => [JSON.stringify(row.key_values), row.number_on_hand])));

        this.storeForm.markAsPristine();

        this.previewUrl.set(imageUrl);

        this.setStatus('info', '');

        if (this.route.snapshot.queryParamMap?.get('draftCleanup') === 'failed') {
          this.setStatus('info', 'Published successfully. Delete the remaining private draft from Drafts.');
        }
        const draftId = this.route.snapshot.queryParamMap?.get('editorDraft');

        if (draftId) void this.restoreEditorDraft(draftId);

      },

      error: (error: unknown) =>

        this.setStatus('error', errorMessage(error, 'Unable to load store item.')),

    });

  }





  async populateCatalogDetails(selection: { product: PodProduct; variantId?: string }): Promise<void> {
    if (this.storeItemId || this.podLocked() || !this.podEnabled()) return;
    const { product, variantId } = selection;
    const controls = this.storeForm.controls;
    if (!controls.name.dirty && !this.route.snapshot.queryParamMap?.get('editorDraft')) controls.name.setValue(product.name);
    if (!controls.description.dirty && product.description && !this.route.snapshot.queryParamMap?.get('editorDraft')) controls.description.setValue(product.description);
    const variants = variantId ? product.variants.filter(variant => variant.variant_id === variantId) : product.variants;
    const costs = variants.map(variant => variant.production_cost)
      .filter(cost => cost?.currency === 'USD' && Number.isFinite(cost.amount) && cost.amount > 0);
    if (this.podPublisher?.marginMode() !== false && !controls.price.dirty && costs.length && !this.route.snapshot.queryParamMap?.get('editorDraft')) {
      controls.price.setValue(Math.max(1, Math.min(...costs.map(cost => cost!.amount))));
      this.catalogDetailsNote.set('');
    }
    this.editorChanged = true;
    if (this.podPublisher?.preview()?.status === 'generated') return;
    this.uploadedImage = '';
    this.generatedImageUri = '';
    this.previewUrl.set('');
    this.deleteImage = false;
  }

  async chooseFulfillment(enabled: boolean): Promise<void> {

    if (enabled === this.podEnabled() || this.podPublisher?.busy() || this.podLocked() || this.saving()) return;

    if (!enabled && this.hadPodMapping && !await confirmAction('Changing to on-hand inventory will remove the fulfillment connection when you save. Existing orders are unchanged. Continue?')) return;

    this.editorChanged = true;

    if (!this.storeItemId) {
      this.fulfillmentListings[this.podEnabled() ? 'pod' : 'inventory'] = this.captureListing();
      this.restoreListing(this.fulfillmentListings[enabled ? 'pod' : 'inventory']);
    }

    this.setPodEnabled(enabled);
    if (enabled && !this.storeItemId && this.podPublisher?.product()) {
      await this.populateCatalogDetails({ product: this.podPublisher.product()!, variantId: this.podPublisher.variantId() });
    }

  }



  fulfillmentKey(event: KeyboardEvent): void {

    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;

    event.preventDefault();

    const group = event.currentTarget as HTMLElement;

    void this.chooseFulfillment(!this.podEnabled()).then(() => {

      group?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();

    });

  }



  async canLeave(): Promise<boolean> {
    if (this.allowExit) return true;
    if (this.saving() || this.podPublisher?.busy()) return false;

    return !(this.storeForm.dirty || this.editorChanged || this.podPublisher?.templateId()) ||

      await confirmAction('Leave this item? Changes since your last saved draft will be lost.');

  }



  async cancelEdit(): Promise<void> {

    if (await this.canLeave()) {

      this.allowExit = true;

      void this.router.navigate(this.supportRoute(['/store/edit', this.storeId]));

    }

  }



  publishItem(): void {

    if (this.podEnabled() && !this.hadPodMapping) void this.podPublisher?.publish();

    else this.saveStoreItem();

  }



  async saveEditorDraft(): Promise<void> {

    if (this.saving() || this.podLocked() || this.podPublisher?.busy()) return;

    const session = this.sessions.session();

    this.saving.set(true);

    try {

      const state = {

        version: 1, itemId: this.storeItemId, form: this.storeForm.getRawValue(),
        // Persist only the inactive listing; the active listing is already in form/image fields.
        fulfillmentListings: Object.fromEntries(Object.entries(this.fulfillmentListings)
          .filter(([key]) => key !== (this.podEnabled() ? 'pod' : 'inventory'))
          .map(([key, listing]) => [key, { ...listing, previewUrl: listing.previewUrl.startsWith('data:') ? '' : listing.previewUrl }])),

        attributes: this.selectedAttributes(), inventory: this.inventoryCounts(),

        podEnabled: this.podEnabled(), localFulfillmentSettings: this.localFulfillmentSettings,

        pod: this.podPublisher?.exportEditorDraft() ?? null,

        uploadedImage: this.uploadedImage, deletedImage: this.deleteImage,

        generatedImageUri: this.generatedImageUri, uploadedImageType: this.uploadedImageType,

      };

      this.editorDraftId ||= crypto.randomUUID();

      await firstValueFrom(this.storeService.saveItemEditorDraft(this.storeId, this.editorDraftId, state));

      if (!session || !sessionMatches(session, this.sessions.session())) return;

      this.storeForm.markAsPristine();
      this.editorChanged = false;
      this.setStatus('success', 'Draft saved privately. Find it under Store Items in Drafts.');
      this.allowExit = true;
      try {
        await this.router.navigate(this.supportRoute(['/store/items', this.storeId]),
          { queryParams: { view: 'drafts' }, replaceUrl: true });
      } finally { this.allowExit = false; }

    } catch {

      this.setStatus('error', 'Unable to save the draft. Your entries are still here. Please retry.', 'save');

    } finally { this.saving.set(false); }

  }



  private async restoreEditorDraft(id: string): Promise<void> {

    const session = this.sessions.session();
    const requestedItemId = this.storeItemId;

    this.saving.set(true);

    try {

      const result = await firstValueFrom(this.storeService.getItemEditorDraft(this.storeId, id));

      if (!session || !sessionMatches(session, this.sessions.session()) || this.storeItemId !== requestedItemId) return;

      const state = result.state;

      if (state.version !== 1 || state.itemId !== this.storeItemId) throw new Error('Draft does not match this item.');

      this.editorDraftId = id;
      this.fulfillmentListings = state.fulfillmentListings ?? {};

      this.storeForm.patchValue(state.form);

      this.selectedAttributes.set(state.attributes);

      this.inventoryCounts.set(state.inventory);

      this.uploadedImage = state.uploadedImage;

      this.deleteImage = state.deletedImage;

      this.generatedImageUri = state.generatedImageUri;

      this.uploadedImageType = state.uploadedImageType || 'image/png';

      this.previewUrl.set(state.uploadedImage ? 'data:' + this.uploadedImageType + ';base64,' + state.uploadedImage : state.form.image_url);

      this.saving.set(false);

      this.setPodEnabled(state.podEnabled);
      // Switching away from a live POD listing resets the local inventory controls.
      // Reapply the saved form after the switch so the draft wins.
      if (!state.podEnabled) this.storeForm.patchValue(state.form);

      this.localFulfillmentSettings = state.localFulfillmentSettings;

      this.restoredPodDraft.set(state.pod);
      this.manualImage = !!state.uploadedImage || !!state.form.image_url;

      this.storeForm.markAsPristine();

      this.setStatus('success', 'Private draft restored. Review the details before publishing.');

    } catch {
      if (this.storeItemId === requestedItemId && session && sessionMatches(session, this.sessions.session())) {
        this.setStatus('error', 'Unable to restore this draft. Please retry from the saved link.');
      }
    }

    finally { this.saving.set(false); }

  }



  private organizationId(): string {

    const session = this.sessions.session();

    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));

  }



  private setStatus(type: 'info' | 'error' | 'success', message: string, location = 'page'): void {
    this.statusLocation.set(location);

    this.statusType.set(type);

    this.statusMessage.set(message);

  }

}



function attributeKey(attribute: StoreAttribute): string {

  return stringValue(

    attribute.storefront_item_attribute_id ??

      attribute.attribute_id ??

      attribute.id ??

      attribute.name,

  );

}

function storeItemSaveErrorMessage(error: unknown): string {
  const message = errorMessage(error, 'Unable to save store item.', true);
  return /duplicate|already exists/i.test(message)
    ? 'An item with this name already exists. Please choose a different name.'
    : message;
}

