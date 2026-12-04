import { podErrorMessage } from './store-pod-errors';
import { validationErrorMessage } from '../../core/api/api-error';
import { MyAccountService } from '../my-account/my-account.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { objectFromApi as unwrapApi, assertApiSuccess } from '../../core/api/api-response';
import { organizationLogoArtwork, uploadedArtwork } from './store-pod-logo';
import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, Subscription, firstValueFrom, timeout } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { AuthSessionService, isOrganizationAccount, organizationIdFor, sessionMatches } from '../../core/auth/auth-session.service';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { readImageFile } from '../../shared/image-field/read-image-file';
import { StoreService } from './store.service';
import { PodProduct, PodPublishRequest, PodItemDetails, artworkSizeError, podPricing } from './store-pod-publishing';

@Component({
  selector: 'app-store-pod-publisher',
  imports: [ButtonModule, DropDownListModule, ImageFieldComponent],
  templateUrl: './store-pod-publisher.component.html',
  styleUrl: './store-pod-publisher.component.css',
})
export class StorePodPublisherComponent implements OnInit {
  @Input() showPublishAction = true;
  @Input() editorDraft: { templateId: string; variantId: string; artwork: string } | null = null;
  @Input() itemId = '';
  @Input() sellingPrice: number | null = null;
  @Input() configured = false;
  @Input({ required: true }) prepareItem!: () => Observable<string>;
  @Output() readonly catalogSelected = new EventEmitter<{ product: PodProduct; variantId?: string }>();
  @Output() readonly detailsLoaded = new EventEmitter<PodItemDetails>();
  @Output() readonly published = new EventEmitter<string>();
  @Output() readonly lockedChange = new EventEmitter<boolean>();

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

  readonly canUseOrganizationLogo = !!this.initialSession &&
    isOrganizationAccount(this.initialSession) && !!organizationIdFor(this.initialSession);
  readonly products = signal<PodProduct[]>([]);
  readonly product = signal<PodProduct | null>(null);
  readonly templateId = signal('');
  readonly variantId = signal('');
  readonly artworkPreview = signal('');
  readonly artworkDimensions = signal('');
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly locked = signal(false);
  readonly contextChanged = signal(false);
  readonly status = signal('not_started');
  readonly message = signal('');
  readonly error = signal('');
  readonly productFields = { text: 'name', value: 'template_id' };
  readonly variantFields = { text: 'name', value: 'variant_id' };

  constructor() {
    this.destroyRef.onDestroy(() => { this.destroyed = true; });
    effect(() => {
      if (!this.initialSession || !sessionMatches(this.initialSession, this.sessions.session())) {
        this.contextChanged.set(true);
        this.detailsRequest?.unsubscribe();
        this.products.set([]);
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
    this.loadCatalog();
  }

  private current(): boolean {
    return !this.destroyed && this.initialSession !== null &&
      sessionMatches(this.initialSession, this.sessions.session());
  }

  private request<T>(request: Observable<T>): Promise<T> {
    return firstValueFrom(request.pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)));
  }

  loadCatalog(): void {
    if (!this.current() || this.loading()) return;
    this.loading.set(true);
    this.error.set('');
    this.service.getPodCatalog().pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: products => {
        if (!this.current()) return;
        const supportedProducts = products.filter(product => product.availability !== 'unsupported')
          .sort((left, right) => left.name.localeCompare(right.name, 'en', { sensitivity: 'base', numeric: true }));
        this.products.set(supportedProducts);
        this.loading.set(false);
        if (this.editorDraft?.templateId) this.selectProduct(this.editorDraft.templateId);
        if (!supportedProducts.length) this.message.set('No products currently support artwork uploads. Please check again later.');
      },
      error: () => {
        if (!this.current()) return;
        this.loading.set(false);
        this.error.set('The merchandise catalog is unavailable. Please retry.');
      },
    });
  }

  chooseProduct(value: unknown): void {
    this.selectProduct((value as PodProduct)?.template_id || '');
  }

  chooseVariant(value: unknown): void {
    if (this.current() && !this.locked() && !this.busy()) {
      this.variantId.set((value as { variant_id?: string })?.variant_id || '');
      const product = this.product();
      if (product) this.catalogSelected.emit({ product, variantId: this.variantId() });
    }
  }

  exportEditorDraft() {
    return { templateId: this.templateId(), variantId: this.variantId(), artwork: this.artworkBase64 };
  }

  selectProduct(id: string): void {
    if (!this.current() || this.locked() || this.busy()) return;
    this.detailsRequest?.unsubscribe();
    const revision = ++this.revision;
    this.templateId.set(id);
    this.variantId.set('');
    this.product.set(null);
    this.loading.set(false);
    this.removeArtwork();
    this.error.set('');
    const selected = this.products().find(product => product.template_id === id);
    if (!selected) return;
    if (selected.availability === 'unsupported') {
      this.product.set(selected);
      return;
    }
    this.loading.set(true);
    this.detailsRequest = this.service.getPodProduct(id).pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: product => {
        if (!this.current() || revision !== this.revision) return;
        this.loading.set(false);
        this.product.set({ ...product, image_url: product.image_url || selected.image_url });
        if (!this.editorDraft) this.catalogSelected.emit({ product: this.product()! });
        const draft = this.editorDraft;
        if (draft?.templateId === id) {
          this.editorDraft = null;
          if (product.variants.some(variant => variant.variant_id === draft.variantId)) {
            this.variantId.set(draft.variantId);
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
      this.status() === 'not_started' && !!this.artworkBase64 && this.pricing()?.proceeds != null &&
      !!this.product()?.variants.some(variant => variant.variant_id === this.variantId());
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
      const artwork = await this.request(this.service.uploadPodArtwork(this.artworkBase64));
      if (!this.current()) return;
      this.artworkId = artwork.artwork_id;
      this.publicationRequest = {
        template_id: this.templateId(), variant_id: this.variantId(), artwork_id: this.artworkId,
      };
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
        this.publicationRequest = { template_id: this.templateId(), variant_id: this.variantId(), artwork_id: artwork.artwork_id };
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
    const result = await this.request(this.service.publishPodItem(this.publicationItemId, this.publicationRequest ?? {}));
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



