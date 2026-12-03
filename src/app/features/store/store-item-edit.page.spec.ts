import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { StoreItemEditPage } from './store-item-edit.page';
import { StoreService } from './store.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

vi.mock('../../shared/ui/confirm-action', () => ({ confirmAction: vi.fn(async () => true) }));

describe('Store item redesign compatibility', () => {
  const session = { accountId: 'org', organizationId: 'org', accountType: 'organization' };
  let page: StoreItemEditPage;
  let service: any;
  beforeEach(() => {
    service = { saveItemEditorDraft: vi.fn(() => of({ status: 'draft' })), saveOrganizationStoreItem: vi.fn(() => of({})), updateOrganizationStoreItem: vi.fn(() => of({})) };
    TestBed.configureTestingModule({ providers: [
      { provide: AssetDownloadService, useValue: { fetchBlob: vi.fn() } },
      { provide: StoreService, useValue: service },
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({}) } } },
      { provide: Router, useValue: { navigate: vi.fn(async () => true) } },
    ] });
    page = TestBed.runInInjectionContext(() => new StoreItemEditPage());
    page.storeId = 'store';
  });

  it('defaults legacy/new items to on-hand and retains stock through fulfillment switches', () => {
    expect(page.podEnabled()).toBe(false);
    page.storeForm.patchValue({ has_attributes: true, manage_inventory: true, required_shipping_address: false });
    page.inventoryCounts.set({ small: 12 });
    page.setPodEnabled(true);
    expect(page.storeForm.controls.manage_inventory.disabled).toBe(true);
    expect(page.storeForm.controls.required_shipping_address.value).toBe(true);
    page.setPodEnabled(false);
    expect(page.storeForm.controls.manage_inventory.value).toBe(true);
    expect(page.inventoryCounts()).toEqual({ small: 12 });
  });

  it('saves a partial private draft without creating a public item', async () => {
    page.storeForm.controls.name.setValue('Unfinished shirt');
    await page.saveEditorDraft();
    expect(service.saveItemEditorDraft).toHaveBeenCalledOnce();
    const state = service.saveItemEditorDraft.mock.calls[0][2];
    expect(state.form.name).toBe('Unfinished shirt');
    expect(state.podEnabled).toBe(false);
    expect(service.saveOrganizationStoreItem).not.toHaveBeenCalled();
  });

  it('creates on-hand items through the existing endpoint and preserves variant inventory', () => {
    page.storeForm.patchValue({ name: 'Shirt', description: 'Cotton', price: 25, has_attributes: true, manage_inventory: true });
    page.previewUrl.set('https://example.com/shirt.png');
    page.selectedAttributes.set([{ name: 'Size', fields: [{ label: 'S', available: true, number_on_hand: 7 }] }]);
    page.saveStoreItem();
    const item = service.saveOrganizationStoreItem.mock.calls[0][1].storefront_items[0];
    expect(item.price).toBe(25);
    expect(item.inventory_field_items[0].number_on_hand).toBe(7);
    expect(item.print_on_demand).toBeUndefined();
  });

  it('updates an existing item without replacing its identifier', () => {
    page.storeItemId = 'existing';
    page.storeForm.patchValue({ name: 'Existing', description: 'Details', price: 12 });
    page.previewUrl.set('https://example.com/image.png');
    page.saveStoreItem();
    expect(service.updateOrganizationStoreItem.mock.calls[0][1].storefront_items[0].storefront_item_id).toBe('existing');
    expect(service.saveOrganizationStoreItem).not.toHaveBeenCalled();
  });

  it('retains established POD mappings during an existing-item save', () => {
    page.storeItemId = 'existing';
    page.hadPodMapping = true;
    page.podMappings.set([{ provider: 'printful', variantId: '123' }]);
    page.setPodEnabled(true);
    page.storeForm.patchValue({ name: 'Existing', description: 'Details', price: 12 });
    page.previewUrl.set('https://example.com/image.png');
    page.saveStoreItem();
    expect(service.updateOrganizationStoreItem.mock.calls[0][1].storefront_items[0].print_on_demand.variants.printful).toBe('123');
  });
  it('fills catalog details and variant cost but preserves user edits', async () => {
    page.setPodEnabled(true);
    const product = { template_id: 'shirt', name: 'Catalog shirt', description: 'Cotton shirt', image_url: '', availability: 'available' as const, unavailable_reason: '', placement: 'front', minimum_width: 1, minimum_height: 1,
      variants: [{ variant_id: 'm', name: 'Medium', size: 'M', color: '', production_cost: { amount: 12.5, currency: 'USD', estimated: true, retrieved_at: '' } }] };
    await page.populateCatalogDetails({ product });
    expect(page.storeForm.controls.name.value).toBe('Catalog shirt');
    expect(page.storeForm.controls.description.value).toBe('Cotton shirt');
    expect(page.storeForm.controls.price.value).toBe(12.5);
    page.storeForm.controls.price.setValue(30);
    page.storeForm.controls.price.markAsDirty();
    page.storeForm.controls.description.setValue('Our fundraiser');
    page.storeForm.controls.description.markAsDirty();
    await page.populateCatalogDetails({ product, variantId: 'm' });
    expect(page.storeForm.controls.price.value).toBe(30);
    expect(page.storeForm.controls.description.value).toBe('Our fundraiser');
  });
});
