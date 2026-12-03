import { firstValueFrom, of } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { StoreService } from './store.service';
import { artworkSizeError, podPricing, PodProduct, podProduct, podPublication } from './store-pod-publishing';

const product: PodProduct = {
  template_id: 'catalog-shirt', name: 'Shirt', image_url: '', availability: 'available',
  unavailable_reason: '', placement: 'front', minimum_width: 1000, minimum_height: 1200,
  variants: [{ variant_id: 'blue-medium', name: 'Blue / M', size: 'M', color: 'Blue' }],
};

describe('Merchandise publishing boundary', () => {
  it('retains unsupported products and future provider variant identities', () => {
    expect(podProduct(product).variants[0].variant_id).toBe('blue-medium');
    expect(podProduct({ ...product, availability: 'unsupported', variants: [] }).availability).toBe('unsupported');
    expect(() => podProduct({ ...product, variants: [{}] })).toThrow();
  });

  it('rejects undersized artwork and missing print requirements', () => {
    expect(artworkSizeError(1000, 1200, product)).toBe('');
    expect(artworkSizeError(999, 1200, product)).toContain('1000 × 1200');
    expect(artworkSizeError(1200, 1199, product)).toContain('Selected');
    expect(artworkSizeError(1200, 1200, { ...product, minimum_width: 0 })).toContain('unavailable');
  });

  it('rejects cross-item and unknown publication results', () => {
    expect(() => podPublication({ storefront_item_id: 'other', status: 'published' }, 'mine')).toThrow();
    expect(() => podPublication({ storefront_item_id: 'mine', status: 'complete' }, 'mine')).toThrow();
  });

  it('creates private drafts without using the public item-save endpoint', async () => {
    const api = { post: vi.fn(() => of({ storefront_item_id: 'draft', status: 'draft' })) };
    const service = new StoreService(api as unknown as ApiClientService);
    const request = { draft_key: 'stable-key', name: 'Community shirt' };
    await firstValueFrom(service.createPodDraft('store/one', request));
    expect(api.post).toHaveBeenCalledWith('/store/store%2Fone/print-on-demand-drafts', request);
    expect(api.post).toHaveBeenCalledTimes(1);
  });

  it('resumes publishing without reconstructing supplier IDs in the browser', async () => {
    const api = { post: vi.fn(() => of({ storefront_item_id: 'item/one', status: 'processing' })) };
    const service = new StoreService(api as unknown as ApiClientService);
    await firstValueFrom(service.publishPodItem('item/one', {}));
    expect(api.post).toHaveBeenCalledWith('/store/items/item%2Fone/print-on-demand-publication', {});
  });

  it('rejects a catalog detail response for a different selected product', async () => {
    const api = { get: vi.fn(() => of(product)) };
    const service = new StoreService(api as unknown as ApiClientService);
    await expect(firstValueFrom(service.getPodProduct('another-product'))).rejects.toThrow('selected product changed');
  });
});


describe('Production pricing estimates', () => {
  const variant = { ...product.variants[0], production_cost: { amount: 10, currency: 'USD', retrieved_at: '2026-10-13T00:00:00Z', estimated: true } };
  it('calculates gross proceeds and margin using the selling price', () => {
    expect(podPricing(variant, 25)).toEqual({ cost: 10, price: 25, proceeds: 15, margin: 60 });
    expect(podPricing(variant, 8)?.proceeds).toBe(-2);
    expect(podPricing(variant, 10)?.margin).toBe(0);
  });
  it('does not invent missing costs or convert unsupported currencies', () => {
    expect(podPricing(product.variants[0], 25)).toBeNull();
    expect(podPricing({ ...variant, production_cost: { ...variant.production_cost, currency: 'EUR' } }, 25)).toBeNull();
    expect(podPricing({ ...variant, production_cost: { ...variant.production_cost, amount: NaN } }, 25)).toBeNull();
    expect(podPricing(variant, null)?.proceeds).toBeNull();
    expect(podPricing(variant, 0)?.margin).toBeNull();
  });
  it('uses cents for monetary subtraction', () => {
    expect(podPricing({ ...variant, production_cost: { ...variant.production_cost, amount: 0.1 } }, 0.3)?.proceeds).toBe(0.2);
  });
});
