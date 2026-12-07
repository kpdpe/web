import { StoreMerchandiseDiscoveryComponent } from './store-merchandise-discovery.component';
import { podErrorMessage } from './store-pod-errors';
import { validationErrorMessage } from '../../core/api/api-error';
import { MyAccountService } from '../my-account/my-account.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { objectFromApi as unwrapApi, assertApiSuccess } from '../../core/api/api-response';
import { organizationLogoArtwork, uploadedArtwork } from './store-pod-logo';
import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, computed, effect, inject, signal } from '@angular/core';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, Subscription, firstValueFrom, timeout } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService, isOrganizationAccount, organizationIdFor, sessionMatches } from '../../core/auth/auth-session.service';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { StoreService } from './store.service';
import { PodProduct, PodPublishRequest, PodItemDetails, PodPreview, PodQuote, artworkSizeError, podPricing } from './store-pod-publishing';

@Component({
  selector: 'app-store-pod-publisher',
  imports: [ButtonModule, ImageFieldComponent, TextBoxModule, StoreMerchandiseDiscoveryComponent],
  templateUrl: './store-pod-publisher.component.html',
  styleUrl: './store-pod-publisher.component.css',
})
export class StorePodPublisherComponent implements OnInit {
  @Input() showPublishAction = true;
  @Input() editorDraft: { templateId: string; variantId: string; variantIds?: string[]; artwork: string; state?: string; postalCode?: string } | null = null;
  @Input() itemId = '';
  private readonly sellingPriceState = signal<number | null>(null);
  @Input() set sellingPrice(value: number | null) { this.sellingPriceState.set(value); }
  get sellingPrice(): number | null { return this.sellingPriceState(); }
  @Input() configured = false;
  @Input({ required: true }) prepareItem!: () => Observable<string>;
  @Output() readonly catalogSelected = new EventEmitter<{ product: PodProduct; variantId?: string }>();
  @Output() readonly detailsLoaded = new EventEmitter<PodItemDetails>();
  @Output() readonly published = new EventEmitter<string>();
  @Output() readonly lockedChange = new EventEmitter<boolean>();
  @Output() readonly previewSelected = new EventEmitter<string>();
  @Output() readonly inventoryRequested = new EventEmitter<void>();
  @Output() readonly quoteRejected = new EventEmitter<void>();

  private readonly service = inject(StoreService);
  private readonly accounts = inject(MyAccountService);
  private readonly assets = inject(AssetDownloadService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly initialSession = this.sessions.session();
  private detailsRequest?: Subscription;
  private revision = 0;
  private imageRevision = 0;
  private destroyed = false;
  private artworkBase64 = '';
  private artworkId = '';
  private publicationItemId = '';
  private publicationRequest?: PodPublishRequest;
  private previewTimer?: ReturnType<typeof setTimeout>;
  private designRevision = 0;
  readonly selectedVariantIds = signal<string[]>([]);
  readonly preview = signal<PodPreview | null>(null);
  readonly previewImageIndex = signal(0);
  readonly quote = signal<PodQuote | null>(null);
  readonly estimateState = signal('');
  readonly estimatePostalCode = signal('');

  readonly canUseOrganizationLogo = !!this.initialSession &&
    isOrganizationAccount(this.initialSession) && !!organizationIdFor(this.initialSession);
  readonly product = signal<PodProduct | null>(null);
  readonly templateId = signal('');
  readonly variantId = signal('');
  readonly variantQuery = signal('');
  readonly visibleVariants = computed(() => (this.product()?.variants ?? []).filter(variant =>
    variant.name.toLocaleLowerCase().includes(this.variantQuery().trim().toLocaleLowerCase())));
  readonly artworkPreview = signal('');
  readonly artworkDimensions = signal('');
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly locked = signal(false);
  readonly contextChanged = signal(false);
  readonly status = signal('not_started');
  readonly message = signal('');
  readonly error = signal('');
  readonly browsing = signal(true);

  constructor() {
    this.destroyRef.onDestroy(() => { this.destroyed = true; clearTimeout(this.previewTimer); });
    effect(() => {
      if (!this.initialSession || !sessionMatches(this.initialSession, this.sessions.session())) {
        this.contextChanged.set(true);
        this.detailsRequest?.unsubscribe();
        this.product.set(null);
        this.artworkPreview.set('');
        this.artworkBase64 = '';
        this.error.set('Your account changed. Reopen the item to continue.');
      }
    });
  }

  ngOnInit(): void {
    this.publicationItemId = this.itemId;
    if (this.itemId) void this.checkStatus();
    if (this.editorDraft?.templateId) this.selectProduct(this.editorDraft.templateId);
  }

  private current(): boolean {
    return !this.destroyed && this.initialSession !== null &&
      sessionMatches(this.initialSession, this.sessions.session());
  }

  private request<T>(request: Observable<T>): Promise<T> {
    return firstValueFrom(request.pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)));
  }

  chooseProduct(value: unknown): void {
    const selected = value as PodProduct;
    if (selected?.template_id) this.selectProduct(selected.template_id, selected);
  }

  chooseVariant(value: unknown): void {
    if (this.current() && !this.locked() && !this.busy()) {
      const id = (value as { variant_id?: string })?.variant_id || '';
      if (!this.product()?.variants.some(option => option.variant_id === id)) return;
      const ids = this.selectedVariantIds();
      if (!ids.includes(id) && ids.length >= 20) { this.error.set('Choose up to 20 product options.'); return; }
      this.selectedVariantIds.set(ids.includes(id) ? ids.filter(option => option !== id) : [...ids, id].sort());
      this.variantId.set(this.selectedVariantIds()[0] ?? '');
      this.invalidateDesign();
      const product = this.product();
      if (product) this.catalogSelected.emit({ product, variantId: this.variantId() });
    }
  }

  selectedVariantName(): string {
    return this.product()?.variants.filter(variant => this.selectedVariantIds().includes(variant.variant_id)).map(variant => variant.name).join(', ') ?? '';
  }

  exportEditorDraft() {
    return { templateId: this.templateId(), variantId: this.variantId(), variantIds: this.selectedVariantIds(), artwork: this.artworkBase64,
      state: this.estimateState(), postalCode: this.estimatePostalCode() };
  }

  selectProduct(id: string, selected?: PodProduct): void {
    if (!this.current() || this.locked() || this.busy()) return;
    if (id === this.product()?.template_id) {
      this.browsing.set(false);
      return;
    }
    this.detailsRequest?.unsubscribe();
    const revision = ++this.revision;
    this.templateId.set(id);
    this.variantId.set('');
    this.selectedVariantIds.set([]);
    this.variantQuery.set('');
    this.product.set(null);
    this.loading.set(false);
    this.removeArtwork();
    this.error.set('');
    if (!id) return;
    if (selected?.availability === 'unsupported') {
      this.product.set(selected);
      return;
    }
    this.loading.set(true);
    this.detailsRequest = this.service.getPodProduct(id).pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: product => {
        if (!this.current() || revision !== this.revision) return;
        this.loading.set(false);
        this.product.set({ ...product, image_url: product.image_url || selected?.image_url || '' });
        this.browsing.set(false);
        if (!this.editorDraft) this.catalogSelected.emit({ product: this.product()! });
        const draft = this.editorDraft;
        if (draft?.templateId === id) {
          this.editorDraft = null;
          if (product.variants.some(variant => variant.variant_id === draft.variantId)) {
            this.variantId.set(draft.variantId);
            this.selectedVariantIds.set((draft.variantIds ?? [draft.variantId]).filter(id => product.variants.some(option => option.variant_id === id)).slice(0, 20));
            this.estimateState.set(draft.state ?? '');
            this.estimatePostalCode.set(draft.postalCode ?? '');
            if (draft.artwork) {
              try {
                const bytes = Uint8Array.from(atob(draft.artwork), char => char.charCodeAt(0));
                void this.selectArtwork(new File([bytes], 'artwork.png', { type: 'image/png' }));
              } catch { this.error.set('The saved artwork could not be restored. Upload it again.'); }
            }
          }
        }

      },
      error: () => {
        if (!this.current() || revision !== this.revision) return;
        this.loading.set(false);
        this.error.set('Product options could not be loaded. Select the product again or choose another.');
      },
    });
  }

  canSavePrintLogo(): boolean {
    return this.canUseOrganizationLogo && this.current() && !this.loading() && !this.busy() &&
      !this.locked() && !!this.artworkBase64;
  }

  async savePrintLogo(): Promise<void> {
    if (!this.canSavePrintLogo()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const currentProfile = await this.request(this.accounts.getProfile(this.initialSession!));
      if (!this.current()) return;
      const profile = unwrapApi<Record<string, unknown>>(assertApiSuccess(currentProfile), 'profile', 'organization');
      if (!Object.prototype.hasOwnProperty.call(profile, 'print_logo_image_url')) {
        throw new Error('Print-logo storage is not available yet.');
      }
      const response = await this.request(this.accounts.updateProfile(this.initialSession!, {
        ...profile,
        print_logo_only: true,
        print_logo_image: this.artworkBase64,
      }));
      assertApiSuccess(response);
      if (this.current()) this.message.set('Print logo saved for future merchandise. Your website logo is unchanged.');
    } catch (error) {
      if (this.current()) {
        this.error.set(validationErrorMessage(error,
          'The print logo could not be saved. Your artwork is still selected; retry saving it.'));
      }
    } finally {
      if (this.current()) this.busy.set(false);
    }
  }

  async useOrganizationLogo(): Promise<void> {
    if (!this.current() || !this.canUseOrganizationLogo || this.locked() || this.busy() || !this.product()) return;
    this.busy.set(true);
    this.error.set('');
    const revision = ++this.imageRevision;
    try {
      const response = await this.request(this.accounts.getProfile(this.initialSession!));
      if (!this.current() || revision !== this.imageRevision) return;
      const profile = unwrapApi<Record<string, unknown>>(assertApiSuccess(response), 'profile', 'organization');
      const logo = profile['print_logo_image_url'] || profile['logo_image_url'];
      if (typeof logo !== 'string' || !logo.trim()) {
        throw new Error('Your organization has no saved logo. Upload print artwork or add a logo in your organization profile.');
      }
      const url = new URL(logo);
      if (url.protocol !== 'https:') throw new Error('The saved logo link is unavailable. Upload a PNG instead.');
      const blob = await this.request(this.assets.fetchBlob(url.href));
      if (!this.current() || revision !== this.imageRevision) return;
      const file = await organizationLogoArtwork(blob);
      if (!this.current() || revision !== this.imageRevision) return;
      this.busy.set(false);
      this.selectArtwork(file);
    } catch (error) {
      if (this.current() && revision === this.imageRevision) {
        this.error.set(error instanceof Error ? error.message : 'The saved logo could not be loaded. Upload a PNG instead.');
      }
    } finally {
      if (this.current()) this.busy.set(false);
    }
  }

  async selectArtwork(file: File): Promise<void> {
    if (!this.current() || this.locked() || this.busy() || !this.product()) return;
    this.removeArtwork();
    this.error.set('');
    const revision = this.imageRevision;
    try {
      file = await uploadedArtwork(file);
    } catch (error) {
      if (this.current() && revision === this.imageRevision) {
        this.error.set(error instanceof Error ? error.message : 'The artwork could not be prepared. Choose another image.');
      }
      return;
    }
    if (!this.current() || revision !== this.imageRevision || !this.product()) return;
    readImageFile(file, image => {
      const decoded = new Image();
      decoded.onload = () => {
        if (!this.current() || revision !== this.imageRevision || !this.product()) return;
        const error = artworkSizeError(decoded.naturalWidth, decoded.naturalHeight, this.product()!);
        if (error) { this.error.set(error); return; }
        this.artworkBase64 = image.base64;
        this.artworkPreview.set(image.dataUrl);
        this.artworkDimensions.set(`${decoded.naturalWidth} × ${decoded.naturalHeight} pixels`);
        this.error.set('');
      };
      decoded.onerror = () => {
        if (this.current() && revision === this.imageRevision) this.error.set('This image could not be read. Choose a valid JPG, PNG or WebP image.');
      };
      decoded.src = image.dataUrl;
    }, { error: message => { if (this.current() && revision === this.imageRevision) this.error.set(message); } });
  }

  removeArtwork(event?: Event): void {
    event?.stopPropagation();
    if (this.locked() || this.busy()) return;
    this.imageRevision++;
    this.invalidateDesign();
    this.artworkBase64 = '';
    this.artworkId = '';
    this.artworkPreview.set('');
    this.artworkDimensions.set('');
  }

  pricing() {
    return podPricing(this.product()?.variants.find(variant => variant.variant_id === this.variantId()), this.sellingPrice);
  }

  money(amount: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(amount);
  }

  canPublish(): boolean {
    return this.current() && !this.loading() && !this.busy() && !this.configured && !this.locked() &&
      this.status() === 'not_started' && this.preview()?.status === 'generated' && this.quoteCurrent() &&
      this.quote()!.variants.every(option => option.estimated_proceeds >= 0);
  }

  private invalidateDesign(): void {
    this.designRevision++;
    clearTimeout(this.previewTimer);
    this.preview.set(null);
    this.previewSelected.emit('');
    this.previewImageIndex.set(0);
    this.quote.set(null);
  }

  setEstimateDestination(state: string, postal: string): void {
    this.estimateState.set(state.trim().toUpperCase());
    this.estimatePostalCode.set(postal.trim());
    this.quote.set(null);
  }

  quoteCurrent(): boolean {
    const quote = this.quote();
    return !!quote && quote.selling_price === this.sellingPrice && Date.parse(quote.expires_at) > Date.now() &&
      quote.variants.length === this.selectedVariantIds().length &&
      quote.variants.every(option => this.selectedVariantIds().includes(option.variant_id));
  }

  variantName(id: string): string { return this.product()?.variants.find(option => option.variant_id === id)?.name ?? id; }
  hasNegativeProceeds(): boolean { return this.quote()?.variants.some(option => option.estimated_proceeds < 0) ?? false; }
  proceedsRange(): string {
    const values = this.quote()?.variants.map(option => option.estimated_proceeds) ?? [];
    if (!values.length) return '';
    const lowest = Math.min(...values), highest = Math.max(...values);
    return lowest === highest ? this.money(lowest) : `${this.money(lowest)} – ${this.money(highest)}`;
  }

  async estimateProceeds(): Promise<void> {
    if (!this.current() || this.busy() || this.locked() || !this.selectedVariantIds().length) return;
    this.busy.set(true); this.error.set(''); this.quote.set(null);
    const revision = this.designRevision;
    try {
      const quote = await this.request(this.service.getPodQuote({ template_id: this.templateId(), variant_ids: this.selectedVariantIds(),
        selling_price: this.sellingPrice, country_code: 'US', state_code: this.estimateState(), postal_code: this.estimatePostalCode() }));
      if (!this.current() || revision !== this.designRevision) return;
      if (quote.currency !== 'USD' || !quote.quote_id || !quote.variants?.length ||
          quote.variants.some(option => !Number.isFinite(option.estimated_proceeds))) throw new Error('The proceeds estimate is incomplete.');
      this.quote.set(quote);
    } catch (error) { if (this.current()) this.error.set(podErrorMessage(error, 'The proceeds estimate is unavailable. Retry before publishing.')); }
    finally { if (this.current()) this.busy.set(false); }
  }

  canGeneratePreview(): boolean {
    return this.current() && !this.busy() && !this.locked() && !!this.artworkBase64 && !!this.selectedVariantIds().length;
  }

  async generatePreview(): Promise<void> {
    if (!this.canGeneratePreview()) return;
    this.invalidateDesign();
    const revision = this.designRevision;
    this.busy.set(true); this.error.set('');
    try {
      if (!this.artworkId) this.artworkId = (await this.request(this.service.uploadPodArtwork(this.artworkBase64))).artwork_id;
      if (!this.current() || revision !== this.designRevision) return;
      const preview = await this.request(this.service.createPodPreview({ template_id: this.templateId(),
        variant_ids: this.selectedVariantIds(), artwork_id: this.artworkId, request_key: crypto.randomUUID() }));
      this.acceptPreview(preview, revision);
    } catch (error) { if (this.current()) this.error.set(podErrorMessage(error, 'The preview could not be generated. Your artwork is still selected; retry.')); }
    finally { if (this.current()) this.busy.set(false); }
  }

  private acceptPreview(preview: PodPreview, revision: number): void {
    if (!this.current() || revision !== this.designRevision) return;
    if (!/^[a-f0-9]{64}$/.test(preview.preview_id) || !Array.isArray(preview.images) ||
        preview.images.some(url => !url.startsWith('https://')) ||
        !['pending', 'processing', 'generated', 'failed', 'needs_reconciliation'].includes(preview.status) ||
        (preview.status === 'generated' && !preview.images.length)) throw new Error('The preview response is incomplete.');
    this.preview.set(preview);
    if (preview.status === 'generated') this.choosePreviewImage(0);
    else if (preview.status === 'pending' || preview.status === 'processing') {
      this.previewTimer = setTimeout(() => void this.pollPreview(revision), Math.max(10, preview.poll_after_seconds || 10) * 1000);
    } else this.error.set('The preview did not complete. Generate a new preview to retry.');
  }

  async pollPreview(revision = this.designRevision): Promise<void> {
    const id = this.preview()?.preview_id;
    if (!id || !this.current() || revision !== this.designRevision) return;
    clearTimeout(this.previewTimer);
    try { this.acceptPreview(await this.request(this.service.getPodPreview(id)), revision); }
    catch (error) { if (this.current() && revision === this.designRevision) this.error.set(podErrorMessage(error, 'Preview status is unavailable. Check again or generate a new preview.')); }
  }

  choosePreviewImage(index: number): void {
    const url = this.preview()?.images[index];
    if (!url || this.locked()) return;
    this.previewImageIndex.set(index); this.previewSelected.emit(url);
  }

  private publishRequest(): PodPublishRequest {
    return { template_id: this.templateId(), variant_id: this.variantId(), variant_ids: this.selectedVariantIds(),
      artwork_id: this.artworkId, preview_id: this.preview()?.preview_id, image_index: this.previewImageIndex(),
      quote_id: this.quote()?.quote_id, country_code: 'US', state_code: this.estimateState(), postal_code: this.estimatePostalCode() };
  }

  async publish(): Promise<void> {
    if (!this.canPublish()) return;
    this.busy.set(true);
    this.error.set('');
    this.message.set('');
    this.lockedChange.emit(true);
    try {
      // Validate and save a private draft before any supplier-side mutation.
      this.publicationItemId = await this.request(this.prepareItem());
      if (!this.current()) return;
      this.locked.set(true);
      this.publicationRequest = this.publishRequest();
      await this.sendPublication();
    } catch (error) {
      if (this.current()) this.error.set(podErrorMessage(error, this.locked()
        ? 'Publishing did not complete. Retry to continue this item; do not create another copy.'
        : 'The item draft could not be saved. Retry publishing.'));
    } finally {
      if (this.current()) {
        this.busy.set(false);
        if (!this.locked()) this.lockedChange.emit(false);
      }
    }
  }

  async retry(): Promise<void> {
    if (!this.current() || this.busy() || !this.publicationItemId) return;
    this.busy.set(true);
    this.error.set('');
    try {
      if (!this.publicationRequest && this.artworkBase64) {
        const artwork = await this.request(this.service.uploadPodArtwork(this.artworkBase64));
        if (!this.current()) return;
        this.artworkId = artwork.artwork_id;
        this.publicationRequest = this.publishRequest();
      }
      await this.sendPublication();
    } catch (error) {
      if (this.current()) this.error.set(podErrorMessage(error,
        'This publication needs another check. Retry later or contact GiveAnywhere support.'));
    } finally {
      if (this.current()) this.busy.set(false);
    }
  }

  private async sendPublication(): Promise<void> {
    if (!this.current()) return;
    let result;
    try {
      result = await this.request(this.service.publishPodItem(this.publicationItemId, this.publicationRequest ?? {}));
    } catch (error) {
      const response = error as { status?: number; error?: { quote?: PodQuote; publication_started?: boolean } };
      // Only explicit pre-publication rejection can unlock a potentially submitted design.
      if (this.current() && ((response.status === 409 && response.error?.quote) ||
          (response.status === 400 && response.error?.publication_started === false))) {
        this.locked.set(false); this.lockedChange.emit(false);
        this.status.set('not_started'); this.quote.set(null);
        this.publicationRequest = undefined; this.publicationItemId = '';
        this.quoteRejected.emit();
      }
      throw error;
    }
    if (!this.current()) return;
    this.status.set(result.status);
    this.message.set(result.status === 'published'
      ? 'Your merchandise is published. GiveAnywhere manages fulfillment.'
      : 'Artwork is being processed. Continue publishing in a moment to finish attaching the item.');
    if (result.status === 'published') this.published.emit(result.storefront_item_id);
  }

  async checkStatus(): Promise<void> {
    if (!this.current() || this.busy() || !this.publicationItemId) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const result = await this.request(this.service.getPodPublication(this.publicationItemId));
      if (!this.current()) return;
      this.status.set(result.status);
      if (result.item) this.detailsLoaded.emit(result.item);
      if (result.status === 'published' && !this.configured) this.published.emit(result.storefront_item_id);
      if (!this.configured && !['not_started', 'draft'].includes(result.status)) {
        this.locked.set(true);
        this.lockedChange.emit(true);
      }
      if (result.status === 'published') this.message.set('This merchandise is already published. Create a new item for a different design or variant.');
    } catch {
      if (this.current()) {
        this.status.set('unknown');
        this.error.set('Publication status is unavailable. Check status before publishing.');
      }
    } finally {
      if (this.current()) this.busy.set(false);
    }
  }
}



