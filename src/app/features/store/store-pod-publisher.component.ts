import { minimumMargin, shippingLocality, usStates, validTarget } from './store-pod-margin';
import { ArtworkSource, PreparedArtwork, optionLabels, prepareArtwork } from './store-pod-customization';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { StoreMerchandiseDiscoveryComponent } from './store-merchandise-discovery.component';
import { NgTemplateOutlet } from '@angular/common';
import { podErrorMessage } from './store-pod-errors';
import { validationErrorMessage } from '../../core/api/api-error';
import { MyAccountService } from '../my-account/my-account.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { objectFromApi as unwrapApi, assertApiSuccess } from '../../core/api/api-response';
import { isStandardMaster, masterSize, organizationLogoArtwork, uploadedArtwork } from './store-pod-logo';
import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, computed, effect, inject, signal } from '@angular/core';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, Subscription, firstValueFrom, timeout } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService, isOrganizationAccount, organizationIdFor, sessionMatches } from '../../core/auth/auth-session.service';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { StoreService } from './store.service';
import { PodVariant, PodProduct, PodPublishRequest, PodItemDetails, PodPreview, PodQuote, artworkSizeError, podPricing } from './store-pod-publishing';

@Component({
  selector: 'app-store-pod-publisher',
  imports: [FilePickerComponent, DropDownListModule, NgTemplateOutlet, ButtonModule, ImageFieldComponent, TextBoxModule, StoreMerchandiseDiscoveryComponent],
  templateUrl: './store-pod-publisher.component.html',
  styleUrl: './store-pod-publisher.component.css',
})
export class StorePodPublisherComponent implements OnInit {
  @Input() showPublishAction = true;
  @Input() editorDraft: { templateId: string; variantId: string; variantIds?: string[]; artwork: string; artworkSource?: ArtworkSource; artworkName?: string; state?: string; postalCode?: string; targetMargin?: number | null } | null = null;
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
  readonly source = signal<ArtworkSource>('custom');
  readonly custom = signal<PreparedArtwork | null>(null);
  readonly logo = signal<PreparedArtwork | null>(null);
  readonly activeArtwork = computed(() => this.source() === 'logo' ? this.logo() : this.custom());
  readonly artworkPreview = computed(() => this.activeArtwork()?.preview ?? '');
  private get artworkBase64(): string { return this.activeArtwork()?.base64 ?? ''; }
  readonly validating = signal(false);
  readonly customIssue = signal('');
  readonly outdated = signal(false);
  readonly masterSize = masterSize;
  private userChoseSource = false;
  private artworkId = '';
  private publicationItemId = '';
  private publicationRequest?: PodPublishRequest;
  private previewTimer?: ReturnType<typeof setTimeout>;
  private designRevision = 0;
  readonly selectedVariantIds = signal<string[]>([]);
  readonly preview = signal<PodPreview | null>(null);
  readonly previewPending = computed(() => ['pending', 'processing'].includes(this.preview()?.status ?? ''));
  readonly previewImageIndex = signal(0);
  readonly quote = signal<PodQuote | null>(null);
  readonly pricingActive = signal(false);
  @Input() set autoPrice(active: boolean) { this.pricingActive.set(active); }
  @Output() readonly recommendedPrice = new EventEmitter<number>();
  readonly marginMode = signal(true);
  readonly targetMargin = signal<number | null>(30);
  readonly customMargin = signal(false);
  readonly margins = [10, 20, 25, 30, 40, 50];
  readonly states = usStates;
  readonly destinationCity = signal('');
  readonly needsState = signal(false);
  readonly locating = signal(false);
  readonly estimating = signal(false);
  readonly estimateError = signal('');
  readonly validTarget = validTarget;
  private quoteVersion = 0;
  private zipVersion = 0;
  private readonly refresh = signal(0);
  private expiryTimer?: ReturnType<typeof setTimeout>;
  readonly estimateState = signal('');
  readonly estimatePostalCode = signal('');

  readonly canUseOrganizationLogo = !!this.initialSession &&
    isOrganizationAccount(this.initialSession) && !!organizationIdFor(this.initialSession);
  readonly product = signal<PodProduct | null>(null);
  readonly templateId = signal('');
  readonly variantId = signal('');
  readonly variantQuery = signal('');
  readonly maxOptions = 20;
  readonly color = signal('');
  readonly size = signal('');
  readonly labels = computed(() => optionLabels(this.product()?.variants ?? []));
  private attributes(key: 'size' | 'color') {
    return [...new Set((this.product()?.variants ?? []).map(v => v[key]?.trim()).filter(Boolean))];
  }
  readonly colors = computed(() => this.attributes('color'));
  readonly sizes = computed(() => this.attributes('size'));
  readonly filtering = computed(() => !!(this.color() || this.size() || this.variantQuery().trim()));
  readonly visibleVariants = computed(() => (this.product()?.variants ?? []).filter(v =>
    (!this.color() || this.color() === v.color?.trim()) && (!this.size() || this.size() === v.size?.trim()) &&
    [v.name, v.color, v.size].join(' ').toLocaleLowerCase().includes(this.variantQuery().trim().toLocaleLowerCase())));
  readonly matchingIds = computed(() => [...new Set([...this.selectedVariantIds(),
    ...this.visibleVariants().filter(v => this.available(v)).map(v => v.variant_id)])]);
  readonly unavailableNotice = signal('');
  readonly previewOptions = computed(() => this.selectedVariantIds().map(id => this.labels().get(id)).join(', '));
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly locked = signal(false);
  readonly contextChanged = signal(false);
  readonly status = signal('not_started');
  readonly feedbackAt = signal<'general' | 'variants' | 'artwork' | 'preview' | 'estimate' | 'publish'>('general');
  readonly message = signal('');
  readonly error = signal('');
  readonly browsing = signal(true);

  constructor() {
    this.destroyRef.onDestroy(() => { this.destroyed = true; clearTimeout(this.previewTimer); clearTimeout(this.expiryTimer); });
    effect(onCleanup => {
      if (!this.pricingActive()) return;
      this.refresh();
      const key = this.pricingKey();
      this.estimateError.set('');
      this.estimating.set(!!key);
      this.quote.set(null);
      if (!key) return;
      const timer = setTimeout(() => void this.estimateProceeds(), 450);
      onCleanup(() => {
        clearTimeout(timer);
        clearTimeout(this.expiryTimer);
        this.quoteVersion++;
        this.estimating.set(false);
      });
    });
    effect(() => {
      if (!this.initialSession || !sessionMatches(this.initialSession, this.sessions.session())) {
        this.contextChanged.set(true);
        this.detailsRequest?.unsubscribe();
        this.product.set(null);
        this.resetSources();
        this.feedbackAt.set('general');
        this.error.set('Your account changed. Reopen the item to continue.');
      }
    });
  }

  ngOnInit(): void {
    if (this.itemId || this.editorDraft) {
      const margin = this.editorDraft?.targetMargin ?? null;
      this.marginMode.set(validTarget(margin));
      if (validTarget(margin)) {
        this.targetMargin.set(margin);
        this.customInput.set(String(margin));
        this.customMargin.set(!this.margins.includes(margin));
      }
    }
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

  available(v: PodVariant): boolean {
    return !!v.variant_id && v.available !== false && !['unsupported', 'unavailable', 'out_of_stock'].includes(v.availability ?? '');
  }

  chooseVariant(value: unknown): void {
    const id = (value as PodVariant)?.variant_id;
    const variant = this.product()?.variants.find(v => v.variant_id === id);
    if (!variant || !this.available(variant)) return;
    const ids = this.selectedVariantIds();
    this.applyOptions(ids.includes(id) ? ids.filter(key => key !== id) : [...ids, id]);
  }

  applyOptions(ids: string[]): void {
    const product = this.product();
    if (!product || !this.current() || this.locked() || this.busy() || ids.length > this.maxOptions ||
      ids.some(id => !product.variants.some(v => v.variant_id === id && this.available(v)))) return;
    this.quote.set(null);
    this.selectedVariantIds.set([...new Set(ids)].sort());
    this.variantId.set(this.selectedVariantIds()[0] ?? '');
    this.unavailableNotice.set('');
    this.invalidateDesign();
    this.catalogSelected.emit({ product, variantId: this.variantId() });
  }

  selectedVariantName(): string {
    return this.product()?.variants.filter(variant => this.selectedVariantIds().includes(variant.variant_id)).map(variant => variant.name).join(', ') ?? '';
  }

  exportEditorDraft() {
    return { templateId: this.templateId(), variantId: this.variantId(), variantIds: this.selectedVariantIds(), artwork: this.artworkBase64,
      artworkSource: this.source(), artworkName: this.activeArtwork()?.name,
      state: this.estimateState(), postalCode: this.estimatePostalCode(), targetMargin: this.marginMode() ? this.targetMargin() : null };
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
    this.quote.set(null);
    this.selectedVariantIds.set([]);
    this.variantQuery.set('');
    this.color.set('');
    this.size.set('');
    this.unavailableNotice.set('');
    this.product.set(null);
    this.loading.set(false);
    this.resetSources();
    this.invalidateDesign();
    this.outdated.set(false);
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
        const eligible = product.variants.filter(v => this.available(v));
        const onlyOption = eligible.length === 1 ? eligible[0].variant_id : '';
        if (onlyOption) {
          this.variantId.set(onlyOption);
          this.selectedVariantIds.set([onlyOption]);
        }
        this.userChoseSource = !!(this.editorDraft || this.itemId || this.configured);
        if (this.editorDraft?.artworkSource !== 'logo' || !this.editorDraft.artwork) void this.checkLogo();
        this.browsing.set(false);
        if (!this.editorDraft) this.catalogSelected.emit({ product: this.product()! });
        const draft = this.editorDraft;
        if (draft?.templateId === id) {
          this.editorDraft = null;
          const saved = draft.variantIds ?? (draft.variantId ? [draft.variantId] : []);
          const ids = saved.filter(id => eligible.some(v => v.variant_id === id)).slice(0, this.maxOptions);
          if (saved.length !== ids.length) this.unavailableNotice.set('Some saved options are no longer available. Review your selections.');
          this.selectedVariantIds.set(ids);
          this.variantId.set(ids[0] ?? '');
          void this.lookupZip(draft.postalCode ?? '', draft.state);
          if (draft.artwork) {
            try {
              const bytes = Uint8Array.from(atob(draft.artwork), char => char.charCodeAt(0));
              const source = draft.artworkSource === 'logo' ? 'logo' : 'custom';
              this.source.set(source);
              void this.validateFile(new File([bytes], 'artwork.png', { type: 'image/png' }), source, draft.artworkName);
            } catch { this.error.set('The saved artwork could not be restored. Upload it again.'); }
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

  readonly logoAction = signal<'checking' | 'use' | 'generate' | 'upload' | 'working' | 'retry'>('checking');
  readonly logoNote = signal('');
  private savedLogo?: File;
  private logoRevision = 0;

  async checkLogo(generating = false): Promise<void> {
    const product = this.product();
    if (!product || !this.canUseOrganizationLogo || !this.current()) return;
    const revision = ++this.logoRevision;
    const active = () => this.current() && revision === this.logoRevision && product === this.product();
    this.savedLogo = undefined;
    this.logoAction.set(generating ? 'working' : 'checking');
    this.logoNote.set('');
    try {
      for (let attempt = 0; active(); attempt++) {
        const response = await this.request(this.accounts.getProfile(this.initialSession!));
        if (!active()) return;
        const profile = unwrapApi<Record<string, unknown>>(assertApiSuccess(response), 'profile', 'organization');
        const pending = profile['logo_generation_status'] === 'pending';
        if (pending && attempt < 40) {
          this.logoAction.set('working');
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        const original = profile['logo_image_url'];
        const candidates = [profile['print_logo_image_url'], profile['enhanced_logo_url'], original];
        let low = false;
        let failed = false;
        for (const link of new Set(candidates)) {
          if (typeof link !== 'string' || !link.trim()) continue;
          try {
            const url = new URL(link);
            if (url.protocol !== 'https:') throw new Error();
            const blob = await this.request(this.assets.fetchBlob(url.href));
            if (!active()) return;
            const file = await organizationLogoArtwork(blob);
            const bitmap = await createImageBitmap(file);
            try {
              if (!active()) return;
              if (bitmap.width * bitmap.height > 100_000_000) throw new Error();
              if (artworkSizeError(bitmap.width, bitmap.height, product) && !isStandardMaster(bitmap.width, bitmap.height)) {
                if (link === original) low = true;
                continue;
              }
              this.savedLogo = file;
              this.logoAction.set('use');
              this.logoNote.set('');
              if ((!this.userChoseSource) && !this.custom() && !this.busy()) {
                this.source.set('logo');
                await this.validateFile(file, 'logo');
              }
              return;
            } finally { bitmap.close(); }
          } catch { failed = true; }
        }
        if (!active()) return;
        if (low) {
          this.logoAction.set('generate');
          this.logoNote.set(generating || pending || profile['logo_generation_status'] === 'failed'
            ? 'A suitable print logo isn’t ready. Try again or upload print artwork directly.'
            : 'Your logo is too small for this product. Upload custom artwork or create a high-resolution copy.');
        } else if (!original && !failed) {
          this.logoAction.set('upload');
          this.logoNote.set('Your organization doesn’t have a logo yet.');
        } else throw new Error();
        return;
      }
    } catch {
      if (active()) {
        this.logoAction.set('retry');
        this.logoNote.set('Could not check your saved logo. Retry or upload print artwork directly.');
      }
    }
  }

  async generateLogo(file?: File): Promise<void> {
    const product = this.product();
    if (!product || !this.current() || this.locked() || this.busy() || !this.canUseOrganizationLogo ||
        this.logoAction() !== (file ? 'upload' : 'generate')) return;
    const revision = ++this.logoRevision;
    const active = () => this.current() && revision === this.logoRevision && product === this.product();
    this.logoAction.set('working');
    this.logoNote.set('');
    try {
      const payload: Record<string, unknown> = {
        generate_print_logo: true, logo_min_width: Math.max(masterSize, product.minimum_width), logo_min_height: Math.max(masterSize, product.minimum_height),
      };
      if (file) {
        const png = await uploadedArtwork(file);
        const bitmap = await createImageBitmap(png);
        bitmap.close();
        payload['logo_image'] = await new Promise<string>((resolve, reject) =>
          readImageFile(png, image => resolve(image.base64), { error: reject }));
      }
      if (!active()) return;
      const result = await this.request(this.accounts.updateProfile(this.initialSession!, payload));
      assertApiSuccess(result);
      if (active()) await this.checkLogo(true);
    } catch {
      if (!active()) return;
      this.logoAction.set('retry');
      this.logoNote.set('Could not prepare your logo. Check the saved logo and try again. Upload a PNG, JPG or WebP up to 3 MiB.');
    }
  }

  private resetSources(): void {
    this.imageRevision++;
    this.logoRevision++;
    this.source.set('custom');
    this.userChoseSource = false;
    this.custom.set(null);
    this.logo.set(null);
    this.savedLogo = undefined;
    this.customIssue.set('');
    this.logoNote.set('');
    this.validating.set(false);
    this.artworkId = '';
  }

  chooseSource(source: ArtworkSource): void {
    if (this.busy() || this.locked() || !this.current() || (source === 'logo' && !this.canUseOrganizationLogo)) return;
    this.userChoseSource = true;
    if (source === this.source()) return;
    this.source.set(source);
    this.imageRevision++;
    this.validating.set(false);
    this.artworkId = '';
    this.invalidateDesign();
    if (source === 'logo' && !this.logo() && this.savedLogo) void this.validateFile(this.savedLogo, 'logo');
  }

  async selectArtwork(file: File): Promise<void> {
    if (this.source() !== 'custom') return;
    this.userChoseSource = true;
    await this.validateFile(file, 'custom');
  }

  private async validateFile(file: File, source: ArtworkSource, name = file.name): Promise<void> {
    const product = this.product();
    if (!product || this.busy() || this.locked() || !this.current()) return;
    const revision = ++this.imageRevision;
    const active = () => revision === this.imageRevision && this.current() && this.product() === product && this.source() === source;
    this.validating.set(true);
    if (source === 'custom') this.customIssue.set('');
    try {
      const prepared = await prepareArtwork(file, product);
      if (!active()) return;
      this.artworkId = '';
      this.invalidateDesign();
      if (source === 'logo') {
        this.logo.set({ ...prepared, name });
        this.logoAction.set('use');
        this.logoNote.set('');
      } else this.custom.set({ ...prepared, name });
    } catch (error) {
      if (!active()) return;
      if (source === 'logo') {
        this.source.set('custom');
        this.logoAction.set('retry');
        this.savedLogo = undefined;
        this.logoNote.set('This logo could not be prepared for printing. Try another image.');
      } else {
        this.customIssue.set((error instanceof Error && /^(Choose |The |Use |Could not |Print )/.test(error.message)
          ? error.message : 'Could not prepare the artwork. Choose another image.') +
          (this.custom() ? ' Your previous artwork is still selected.' : ''));
      }
    } finally {
      if (revision === this.imageRevision) this.validating.set(false);
    }
  }

  removeArtwork(event?: Event): void {
    event?.stopPropagation();
    if (this.source() !== 'custom' || this.locked() || this.busy()) return;
    this.userChoseSource = true;
    this.imageRevision++;
    this.validating.set(false);
    this.customIssue.set('');
    this.custom.set(null);
    this.artworkId = '';
    this.invalidateDesign();
  }

  pricing() {
    return podPricing(this.product()?.variants.find(variant => variant.variant_id === this.variantId()), this.sellingPrice);
  }

  money(amount: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(amount);
  }

  canPublish(): boolean {
    return this.current() && !this.validating() && !this.loading() && !this.busy() && !this.configured && !this.locked() &&
      this.status() === 'not_started' && this.preview()?.status === 'generated' && this.quoteCurrent() &&
      this.quote()!.variants.every(option => option.estimated_proceeds >= 0);
  }

  private invalidateDesign(): void {
    if (this.preview()) this.outdated.set(true);
    if (this.feedbackAt() === 'preview') this.error.set('');
    this.designRevision++;
    clearTimeout(this.previewTimer);
    this.preview.set(null);
    this.previewSelected.emit('');
    this.previewImageIndex.set(0);
    // Artwork and preview changes do not affect shipping or price.
  }

  readonly customInput = signal('');
  setCustomMargin(value: string): void {
    this.customInput.set(value);
    this.targetMargin.set(/^\d{1,2}(?:\.\d{0,2})?$/.test(value.trim()) ? Number(value) : null);
  }

  async lookupZip(value: string, savedState = ''): Promise<void> {
    const version = ++this.zipVersion;
    const zip = value.trim();
    this.setEstimateDestination('', zip);
    this.destinationCity.set('');
    this.needsState.set(false);
    this.locating.set(false);
    if (!/^\d{5}(-\d{4})?$/.test(zip)) return;
    this.locating.set(true);
    const match = await shippingLocality(zip);
    if (version !== this.zipVersion || !this.current()) return;
    this.locating.set(false);
    this.needsState.set(!match);
    this.destinationCity.set(match?.[0] ?? '');
    this.estimateState.set(match?.[1] ?? (this.states.includes(savedState) ? savedState : ''));
  }

  readonly pricingKey = computed(() => {
    const value = this.marginMode() ? this.targetMargin() : this.sellingPrice;
    if (!this.pricingActive() || this.contextChanged() || this.locked() || !this.templateId() ||
        !this.selectedVariantIds().length || !this.states.includes(this.estimateState()) ||
        !/^\d{5}(-\d{4})?$/.test(this.estimatePostalCode()) ||
        (this.marginMode() ? !validTarget(value) : !value || value < 1 || value > 1_000_000 || Number(value.toFixed(2)) !== value)) return '';
    return JSON.stringify([this.templateId(), this.selectedVariantIds(), this.estimateState(), this.estimatePostalCode(), this.marginMode(), value]);
  });

  private acceptedKey = '';
  retryPricing(): void { this.refresh.update(n => n + 1); }
  marginLabel(quote: PodQuote): string { return minimumMargin(quote).toFixed(2) + '%'; }

  setEstimateDestination(state: string, postal: string): void {
    this.estimateState.set(state.trim().toUpperCase());
    this.estimatePostalCode.set(postal.trim());
    this.quote.set(null);
  }

  quoteCurrent(): boolean {
    const quote = this.quote();
    return !!quote && (!this.pricingActive() || (!!this.acceptedKey && this.acceptedKey === this.pricingKey())) && quote.selling_price === this.sellingPrice && Date.parse(quote.expires_at) > Date.now() &&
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
    const key = this.pricingKey();
    if (!key || !this.current()) return;
    const version = ++this.quoteVersion;
    const active = () => this.current() && version === this.quoteVersion && key === this.pricingKey();
    this.estimating.set(true);
    this.estimateError.set('');
    this.quote.set(null);
    const ids = this.selectedVariantIds();
    const target = this.marginMode() ? this.targetMargin() : null;
    try {
      const quote = await this.request(this.service.getPodQuote({
        template_id: this.templateId(), variant_ids: ids, country_code: 'US',
        state_code: this.estimateState(), postal_code: this.estimatePostalCode(),
        ...(target == null ? { selling_price: this.sellingPrice } : { target_margin_percent: target })
      }));
      if (!active()) return;
      const remaining = Date.parse(quote.expires_at) - Date.now();
      if (quote.currency !== 'USD' || !quote.quote_id || !(remaining > 0) ||
          !Number.isFinite(quote.selling_price) || quote.selling_price < 1 ||
          ![quote.platform_fee, quote.processing_fee].every(Number.isFinite) ||
          quote.variants?.length !== ids.length || !ids.every(id => quote.variants.some(line => line.variant_id === id)) ||
          quote.variants.some(line => ![line.estimated_proceeds, line.shipping_cost, line.fulfillment_cost].every(Number.isFinite)) ||
          (target == null ? quote.selling_price !== this.sellingPrice : minimumMargin(quote) + 1e-8 < target))
        throw new Error('The proceeds estimate is incomplete. Please try again.');
      this.acceptedKey = key;
      if (target != null) this.recommendedPrice.emit(quote.selling_price);
      this.quote.set(quote);
      clearTimeout(this.expiryTimer);
      this.expiryTimer = setTimeout(() => { if (active()) this.retryPricing(); }, remaining + 50);
    } catch (error) {
      if (!active()) return;
      const reason = this.previewError(error, 'Could not estimate proceeds. Check the shipping destination and retry.');
      this.estimateError.set(target != null && reason.includes('Enter a selling price')
        ? 'Automatic pricing is unavailable. Choose Set a selling price to estimate proceeds manually.' : reason);
    } finally { if (active()) this.estimating.set(false); }
  }

  previewBlocker(): string {
    if (!this.current()) return 'Your session changed. Reopen this item to continue.';
    if (this.locked()) return 'This item is locked for editing.';
    if (this.busy()) return 'Wait for the current action to finish.';
    const status = this.preview()?.status;
    if (status === 'processing' || status === 'pending') return 'Your preview is being generated. Check its status below.';
    if (!this.selectedVariantIds().length) return 'Select at least one product option above to generate a preview.';
    const product = this.product();
    if (!product || !product.template_id || !product.placement?.trim() || product.availability === 'unsupported' || this.loading())
      return 'Print details are unavailable. Choose another product.';
    if (this.selectedVariantIds().length > this.maxOptions ||
        this.selectedVariantIds().some(id => !product.variants.some(v => v.variant_id === id && this.available(v))))
      return 'Review the available product options.';
    if (this.validating()) return 'Checking artwork…';
    const artwork = this.activeArtwork();
    if (!artwork?.base64) return this.source() === 'logo' ? 'Select a valid logo or upload custom artwork.' : 'Upload custom artwork to continue.';
    const issue = artworkSizeError(artwork.width, artwork.height, product);
    if (issue) return issue;
    return '';
  }

  canGeneratePreview(): boolean {
    return !this.previewBlocker();
  }

  private previewError(error: unknown, fallback: string): string {
    return Number((error as { status?: number } | null)?.status) >= 500 ? fallback : podErrorMessage(error, fallback);
  }

  async generatePreview(): Promise<void> {
    if (!this.canGeneratePreview()) return;
    this.invalidateDesign();
    this.outdated.set(false);
    const revision = this.designRevision;
    this.feedbackAt.set('preview');
    this.message.set('');
    this.busy.set(true); this.error.set('');
    try {
      if (!this.artworkId) {
        // Identical artwork writes use the same account-scoped SHA-256 key.
        const content = this.artworkBase64;
        const upload = () => this.request(this.service.uploadPodArtwork(content));
        const artwork = await upload().catch(async error => {
          if (![502, 503, 504].includes(error?.status)) throw error;
          await new Promise(resolve => setTimeout(resolve, 800));
          if (!this.current() || revision !== this.designRevision) throw error;
          return upload();
        });
        if (!this.current() || revision !== this.designRevision) return;
        this.artworkId = artwork.artwork_id;
      }
      if (!this.current() || revision !== this.designRevision) return;
      const preview = await this.request(this.service.createPodPreview({ template_id: this.templateId(),
        variant_ids: this.selectedVariantIds(), artwork_id: this.artworkId, request_key: crypto.randomUUID() }));
      this.acceptPreview(preview, revision);
    } catch (error) { if (this.current() && revision === this.designRevision) this.error.set(this.previewError(error,
      this.artworkId ? 'Could not generate the preview. Your artwork is saved. Try generating the preview again.'
        : 'Could not upload your artwork. It’s still selected. Try generating the preview again.')); }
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
    } else { this.feedbackAt.set('preview'); this.error.set('The preview did not complete. Generate a new preview to retry.'); }
  }

  async pollPreview(revision = this.designRevision): Promise<void> {
    const id = this.preview()?.preview_id;
    if (!id || !this.current() || revision !== this.designRevision || !['pending','processing'].includes(this.preview()!.status)) return;
    clearTimeout(this.previewTimer);
    try { this.acceptPreview(await this.request(this.service.getPodPreview(id)), revision); }
    catch (error) { if (this.current() && revision === this.designRevision) { this.feedbackAt.set('preview'); this.error.set(this.previewError(error, 'Preview status is unavailable. Check preview status again.')); } }
  }

  choosePreviewImage(index: number): void {
    const url = this.preview()?.images[index];
    if (!url || this.locked() || this.preview()?.status !== 'generated') return;
    this.previewImageIndex.set(index); this.previewSelected.emit(url);
  }

  private publishRequest(): PodPublishRequest {
    return { template_id: this.templateId(), variant_id: this.variantId(), variant_ids: this.selectedVariantIds(),
      artwork_id: this.artworkId, preview_id: this.preview()?.preview_id, image_index: this.previewImageIndex(),
      quote_id: this.quote()?.quote_id, country_code: 'US', state_code: this.estimateState(), postal_code: this.estimatePostalCode() };
  }

  async publish(): Promise<void> {
    if (!this.canPublish()) return;
    this.feedbackAt.set('publish');
    this.message.set('');
    this.busy.set(true);
    this.error.set('');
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
    this.feedbackAt.set('general');
    this.message.set('');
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



