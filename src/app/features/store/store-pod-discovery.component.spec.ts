import { vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { computed } from '@angular/core';
import { of, Subject, throwError } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { MyAccountService } from '../my-account/my-account.service';
import { StoreService } from './store.service';
import { StorePodPublisherComponent } from './store-pod-publisher.component';
import { PodProduct, PodPreview, PodQuote } from './store-pod-publishing';

vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {}, ButtonDirective: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));

const product: PodProduct = {
  template_id: 'shirt', name: 'Cotton T-Shirt', availability: 'available', image_url: '',
  unavailable_reason: '', minimum_width: 1, minimum_height: 1, placement: 'front',
  variants: [{ variant_id: 'blue-m', name: 'Blue / M', size: 'M', color: 'Blue',
    production_cost: { amount: 12, currency: 'USD', estimated: true, retrieved_at: '' } }],
};

describe('Product discovery and publication safeguards', () => {
  let publisher: StorePodPublisherComponent;
  let details: Subject<PodProduct>;
  let previews: Subject<PodPreview>;
  let quotes: Subject<PodQuote>;
  let publicationError: unknown;
  beforeEach(() => {
    const session = { accountId: 'org', organizationId: 'org', accountType: 'organization' };
    details = new Subject<PodProduct>();
    previews = new Subject<PodPreview>(); quotes = new Subject<PodQuote>();
    publicationError = { status: 503, error: { error: 'Temporarily unavailable.' } };
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: StoreService, useValue: {
        getPodDiscovery: () => of({ products: [product], categories: [], stale: false }), getPodProduct: () => details,
        uploadPodArtwork: () => of({ artwork_id: 'a'.repeat(64) }), createPodPreview: () => previews,
        getPodQuote: () => quotes,
        publishPodItem: () => throwError(() => publicationError),
      } },
      { provide: MyAccountService, useValue: {} },
      { provide: AssetDownloadService, useValue: {} },
    ] });
    publisher = TestBed.runInInjectionContext(() => new StorePodPublisherComponent());

  });

  it('loads real detail responses before opening customization', () => {
    publisher.chooseProduct(product);
    expect(publisher.loading()).toBe(true);
    expect(publisher.product()).toBeNull();
    details.next(product);
    expect(publisher.product()).toEqual(product);
    expect(publisher.browsing()).toBe(false);
    expect(publisher.loading()).toBe(false);
  });

  it('requires confirmed images and a current nonnegative estimate for every selected option', () => {
    publisher.product.set(product);
    publisher.variantId.set('blue-m');
    publisher.selectedVariantIds.set(['blue-m']);
    publisher.sellingPrice = 20;
    expect(publisher.canPublish()).toBe(false);
    (publisher as unknown as { artworkBase64: string }).artworkBase64 = 'validated-test-artwork';
    expect(publisher.canPublish()).toBe(false);
    publisher.preview.set({ preview_id: 'a'.repeat(64), status: 'generated', images: ['https://images.test/product.png'], poll_after_seconds: 10 });
    publisher.quote.set({ quote_id: 'quote', currency: 'USD', selling_price: 20, platform_fee: 1, processing_fee: 1,
      payer_cover_available: false, expires_at: new Date(Date.now() + 60000).toISOString(),
      variants: [{ variant_id: 'blue-m', fulfillment_cost: 12, shipping_cost: 4, estimated_proceeds: 2 }] });
    expect(publisher.canPublish()).toBe(true);
    const publishEnabled = computed(() => publisher.canPublish());
    expect(publishEnabled()).toBe(true);
    publisher.sellingPrice = 11;
    expect(publishEnabled()).toBe(false);
    expect(publisher.canPublish()).toBe(false);
    publisher.sellingPrice = 20;
    expect(publishEnabled()).toBe(true);
    publisher.selectedVariantIds.set(['unknown']);
    expect(publisher.canPublish()).toBe(false);
    publisher.selectedVariantIds.set(['blue-m']);
    publisher.quote.set({ ...publisher.quote()!, variants: [{ ...publisher.quote()!.variants[0], estimated_proceeds: -1 }] });
    expect(publisher.canPublish()).toBe(false);
  });

  it('uses only actual combinations and invalidates images and estimates when options change', () => {
    publisher.product.set({ ...product, variants: [...product.variants, { ...product.variants[0], variant_id: 'blue-l', name: 'Blue / L' }] });
    publisher.chooseVariant({ variant_id: 'blue-m' }); publisher.chooseVariant({ variant_id: 'blue-l' });
    expect(publisher.selectedVariantIds()).toEqual(['blue-l', 'blue-m']);
    publisher.chooseVariant({ variant_id: 'red-xl' });
    expect(publisher.selectedVariantIds()).toHaveLength(2);
    publisher.preview.set({ preview_id: 'a'.repeat(64), status: 'generated', images: [], poll_after_seconds: 10 });
    publisher.chooseVariant({ variant_id: 'blue-m' });
    expect(publisher.selectedVariantIds()).toEqual(['blue-l']);
    expect(publisher.preview()).toBeNull(); expect(publisher.quote()).toBeNull();
  });

  it('does not restore an obsolete generated image after the design changes', async () => {
    publisher.product.set(product); publisher.selectedVariantIds.set(['blue-m']);
    (publisher as unknown as { artworkBase64: string }).artworkBase64 = 'artwork';
    const generating = publisher.generatePreview();
    await Promise.resolve(); await Promise.resolve();
    publisher.busy.set(false); publisher.removeArtwork();
    previews.next({ preview_id: 'a'.repeat(64), status: 'generated', images: ['https://images.test/old.png'], poll_after_seconds: 10 });
    await generating;
    expect(publisher.preview()).toBeNull(); expect(publisher.canPublish()).toBe(false);
  });

  it('invalidates the quote when the destination changes', () => {
    publisher.quote.set({ quote_id: 'old' } as PodQuote);
    publisher.setEstimateDestination('ca', '90001');
    expect(publisher.estimateState()).toBe('CA'); expect(publisher.quote()).toBeNull();
  });

  it('unlocks a rejected option only when the server confirms publication never started', async () => {
    Object.assign(publisher, { publicationItemId: 'draft', publicationRequest: { template_id: 'shirt', variant_id: 'blue-m', artwork_id: 'artwork' } });
    publisher.locked.set(true);
    publicationError = { status: 400, error: { error: 'Option no longer available.', publication_started: false } };
    let rejected = false; publisher.quoteRejected.subscribe(() => { rejected = true; });
    await publisher.retry();
    expect(publisher.locked()).toBe(false); expect(rejected).toBe(true);
    expect(publisher.error()).toContain('Option no longer available');
  });

  it('retains the publication lock after an ambiguous service failure', async () => {
    Object.assign(publisher, { publicationItemId: 'draft', publicationRequest: { template_id: 'shirt', variant_id: 'blue-m', artwork_id: 'artwork' } });
    publisher.locked.set(true);
    await publisher.retry();
    expect(publisher.locked()).toBe(true);
  });

  it('blocks a second publication while the first request is running', () => {
    publisher.product.set(product);
    publisher.variantId.set('blue-m');
    publisher.sellingPrice = 20;
    (publisher as unknown as { artworkBase64: string }).artworkBase64 = 'validated-test-artwork';
    publisher.busy.set(true);
    expect(publisher.canPublish()).toBe(false);
  });
});
