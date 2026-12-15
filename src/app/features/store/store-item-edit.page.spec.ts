import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, Subject } from 'rxjs';
import { StoreItemEditPage } from './store-item-edit.page';
import { StoreService } from './store.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { vi } from 'vitest';

// These tests exercise editor state without instantiating the browser controls.
vi.mock('@syncfusion/ej2-angular-navigations', () => ({ MenuModule: class {}, MenuComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {}, ButtonDirective: class {}, SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));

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

  it('preserves separate listing text and images when switching workflows', async () => {
    page.storeForm.patchValue({ name: 'Inventory shirt', description: 'Already printed', price: 25 });
    page.storeForm.controls.name.markAsDirty();
    page.previewUrl.set('https://example.com/inventory.png');
    await page.chooseFulfillment(true);
    expect(page.storeForm.controls.name.value).toBe('');
    expect(page.storeForm.controls.name.dirty).toBe(false);
    page.storeForm.patchValue({ name: 'Custom mug', description: 'Made to order', price: 30 });
    page.previewUrl.set('https://example.com/mug.png');
    await page.chooseFulfillment(false);
    expect(page.storeForm.controls.name.value).toBe('Inventory shirt');
    expect(page.storeForm.controls.name.dirty).toBe(true);
    expect(page.previewUrl()).toBe('https://example.com/inventory.png');
    page.acceptPodPreview('https://example.com/generated-mug.png');
    expect(page.previewUrl()).toBe('https://example.com/inventory.png');
    await page.chooseFulfillment(true);
    expect(page.storeForm.controls.name.value).toBe('Custom mug');
    expect(page.previewUrl()).toBe('https://example.com/generated-mug.png');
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

  it('updates the same private draft, then retires it after confirmed publication', async () => {
    service.deleteItemEditorDraft = vi.fn(() => of({status: 'deleted'}));
    await page.saveEditorDraft();
    const id = service.saveItemEditorDraft.mock.calls[0][1];
    await page.saveEditorDraft();
    expect(service.saveItemEditorDraft.mock.calls[1][1]).toBe(id);
    expect(service.deleteItemEditorDraft).not.toHaveBeenCalled();
    page.podPublished('published');
    expect(service.deleteItemEditorDraft).toHaveBeenCalledWith('store', id);
  });

  it('leaves stale creation drafts behind after confirmed publication', async () => {
    page.podDraftId = 'pending-item';
    page.storeForm.controls.name.setValue('Published mug');
    page.storeForm.markAsDirty();
    page.podPublisher = { busy: () => true, templateId: () => 'mug' } as any;
    page.podPublished('published-item');
    expect(page.storeItemId).toBe('published-item');
    expect(page.podDraftId).toBe('');
    expect(page.storeForm.pristine).toBe(true);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(
      ['/store', 'store', 'item', 'edit', 'published-item'], { replaceUrl: true });
    expect(service.saveOrganizationStoreItem).not.toHaveBeenCalled();
    expect(await page.canLeave()).toBe(true);
  });

  it('ignores a draft response that arrives after publication', async () => {
    const response = new Subject<any>();
    service.getItemEditorDraft = vi.fn(() => response);
    const restoring = (page as any).restoreEditorDraft('old-draft');
    page.storeForm.controls.name.setValue('Published mug');
    page.podPublished('published-item');
    const status = vi.spyOn(page as any, 'setStatus');
    response.next({ state: { version: 1, itemId: '', form: { name: 'Stale draft' } } });
    await restoring;
    expect(page.storeForm.controls.name.value).toBe('Published mug');
    expect(status).not.toHaveBeenCalled();
  });

  it('ignores a stale draft failure after publication', async () => {
    const response = new Subject<any>();
    service.getItemEditorDraft = vi.fn(() => response);
    const restoring = (page as any).restoreEditorDraft('old-draft');
    page.podPublished('published-item');
    const status = vi.spyOn(page as any, 'setStatus');
    response.error(new Error('Draft unavailable'));
    await restoring;
    expect(status).not.toHaveBeenCalled();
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
