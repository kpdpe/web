import { of, firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { StoreService } from './store.service';
import { fulfillmentMappings, printOnDemandProduct, safeTrackingUrls } from './store-print-on-demand';

describe('Store print-on-demand contracts', () => {
  it('preserves future service mappings and trims values without changing their identity', () => {
    const product = { variants: { printful: '123', regional: 'sku-blue' } };
    expect(printOnDemandProduct(fulfillmentMappings(product))).toEqual(product);
    expect(printOnDemandProduct([{ provider: ' printful ', variantId: ' 123 ' }])).toEqual({ variants: { printful: '123' } });
    expect(fulfillmentMappings()).toEqual([]);
  });

  it('rejects missing, duplicate, invalid and overflowing service variants before save', () => {
    expect(() => printOnDemandProduct([])).toThrow();
    expect(() => printOnDemandProduct([{ provider: 'printful', variantId: '' }])).toThrow();
    expect(() => printOnDemandProduct([{ provider: 'printful', variantId: 'abc' }])).toThrow();
    expect(() => printOnDemandProduct([{ provider: 'printful', variantId: '9223372036854775808' }])).toThrow();
    expect(() => printOnDemandProduct([{ provider: 'Printful', variantId: '123' }])).toThrow();
    expect(() => printOnDemandProduct([{ provider: 'printful', variantId: '123' }, { provider: 'printful', variantId: '456' }])).toThrow();
  });

  it('shows only safe unique HTTPS tracking links', () => {
    expect(safeTrackingUrls(['https://carrier.test/1', 'https://carrier.test/1', 'javascript:alert(1)', 'https://user:pass@carrier.test/', 'not a URL']))
      .toEqual(['https://carrier.test/1']);
  });

  it('calls the organization-scoped gateway route and preserves an unsupported destination result', async () => {
    const response = { storefront_item_id: 'item/one', country_code: 'GB', print_on_demand: true, selected_provider: null, options: [] };
    const api = { get: vi.fn(() => of(response)) };
    const service = new StoreService(api as unknown as ApiClientService);
    expect(await firstValueFrom(service.getPrintOnDemandOptions('org', 'item/one', ' gb '))).toEqual(response);
    expect(api.get).toHaveBeenCalledWith('/organization/org/storeitems/item%2Fone/print-on-demand-options?country_code=GB');
  });

  it('rejects malformed and mismatched availability responses rather than showing no coverage', async () => {
    const api = { get: vi.fn(() => of({ options: [] })) };
    const service = new StoreService(api as unknown as ApiClientService);
    await expect(firstValueFrom(service.getPrintOnDemandOptions('org', 'item', 'US'))).rejects.toThrow('invalid availability');
  });
});
