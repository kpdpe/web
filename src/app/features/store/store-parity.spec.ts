import { Location } from '@angular/common';
import { StoreAttributeEditPage } from './store-attribute-edit.page';
import { AuctionManagementPage } from '../auction/auction-management.page';
import { AuctionService } from '../auction/auction.service';
vi.mock('@syncfusion/ej2-popups', () => ({
  DialogUtility: {
    confirm: (options: { okButton: { click: () => void } }) => {
      queueMicrotask(() => options.okButton.click());
      return { hide: vi.fn(), destroy: vi.fn() };
    },
  },
}));
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { StoreEditPage } from './store-edit.page';
import { StoreItemEditPage } from './store-item-edit.page';
import { StoreManagementPage } from './store-management.page';
import { StoreOrderEditPage } from './store-order-edit.page';
import { StorePromoCodeEditPage } from './store-promo-code-edit.page';
import { StoreService, assertStoreResponse, objectFromApi } from './store.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { storeDateFromUtc, storeDateToUtc } from './store-date';

describe('Store source contract parity', () => {
  it('keeps attribute deletion success when background stores finish later', async () => {
    setup({}, { storeTab: 'attributes' });
    const backgroundStores = new Subject<unknown>();
    const attributes = new Subject<unknown>();
    stores['getOrganizationStores'] = vi.fn(() => backgroundStores);
    stores['getOrganizationStoreAttributes'] = vi.fn(() => attributes);
    stores['deleteOrganizationStoreAttribute'] = vi.fn(() => of({}));
    const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
    page.ngOnInit();
    attributes.next([{ attribute_id: 'custom', name: 'Custom' }]);
    attributes.complete();
    stores['getOrganizationStoreAttributes'] = vi.fn(() => of([]));
    await page.deleteAttribute({ attribute_id: 'custom' });
    backgroundStores.next([]);
    expect(page.statusMessage()).toBe('Store attribute deleted successfully.');
    expect(page.statusType()).toBe('success');
    expect(page.attributes()).toEqual([]);
  });
  it('retains attribute update confirmation after router navigation has finished', () => {
    setup();
    vi.spyOn(TestBed.inject(Router), 'getCurrentNavigation').mockReturnValue(null);
    vi.spyOn(TestBed.inject(Location), 'getState').mockReturnValue({ attributeSaved: 'updated' });
    const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
    expect(page.saveSuccess()).toBe('Attribute updated successfully.');
  });
  it.each([{ rows: [] }, { rows: [{ promo_code_id: 'remaining', category: 'store', code: 'KEEP' }] }])(
    'keeps deletion success visible after an asynchronous promo refresh',
    async ({ rows }) => {
      setup();
      const deletion = new Subject<unknown>();
      const refresh = new Subject<unknown>();
      stores['deleteOrganizationPromoCode'] = vi.fn(() => deletion);
      stores['getOrganizationPromoCodes'] = vi.fn(() => refresh);
      const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
      await page.deletePromoCode({ promo_code_id: 'removed' });
      expect(page.statusMessage()).not.toBe('Promo code deleted successfully.');
      deletion.next({});
      expect(page.statusMessage()).toBe('Promo code deleted successfully.');
      refresh.next({ promoCodeList: rows });
      expect(page.statusMessage()).toBe('Promo code deleted successfully.');
      expect(page.statusType()).toBe('success');
      expect(page.promoCodes()).toHaveLength(rows.length);
    },
  );
  let stores: Record<string, ReturnType<typeof vi.fn>>;
  let navigate: ReturnType<typeof vi.spyOn>;
  const session = { accountId: 'staff', organizationId: 'organization', accountType: 'staff' };
  function setup(params: Record<string, string> = {}, data = {}) {
    stores = {
      getOrganizationStores: vi.fn(() =>
        of({ storefronts: [{ storefront_id: 'other', name: 'Other', open: true }] }),
      ),
      getOrganizationStoreDetails: vi.fn(() =>
        of({
          storefront: {
            storefront_id: 'selected',
            name: 'Shop',
            description: 'Goods',
            campaign_id: 'campaign',
            open: true,
          },
        }),
      ),
      getOrganizationStoreItems: vi.fn(() => of([{ storefront_item_id: 'item', name: 'Mug' }])),
      getAllOrganizationStoreItems: vi.fn(() =>
        of([
          { storefront_item_id: 'item', name: 'Mug' },
          { storefront_item_id: 'new', name: 'Hat' },
        ]),
      ),
      getOrganizationStoreAttributes: vi.fn(() => of([])),
      saveOrganizationStore: vi.fn(() => of({ storefront_id: 'created' })),
      updateOrganizationStore: vi.fn(() => of({})),
      saveOrganizationStoreItem: vi.fn(() => of({})),
      importOrganizationStoreItems: vi.fn(() => of({})),
      getOrganizationStoresItemInventoryData: vi.fn(() =>
        of({
          inventory_field_items: [
            { threshold: 2, number_on_hand: 5, key_values: [{ key: 'Size', value: 'M' }] },
          ],
        }),
      ),
      updateOrganizationStoresItemInventoryData: vi.fn(() => of({})),
      getStoreOrderDetails: vi.fn(() =>
        of({
          storefront_order_id: 'order',
          status_state: 'paid',
          email: 'buyer@example.test',
          name_address: {
            name: 'Buyer',
            phone: '5555555555',
            address: { street_1: '1 Main', state: 'CA', postal_code: '90210' },
          },
          tracking_number: 'track',
          order_items: [],
        }),
      ),
      updateStoreOrderDetails: vi.fn(() => of({})),
      saveOrganizationPromoCode: vi.fn(() => of({})),
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: convertToParamMap(params), data },
            queryParamMap: of(convertToParamMap({})),
            paramMap: of(convertToParamMap(params)),
            data: of(data),
          },
        },
        { provide: StoreService, useValue: stores },
        { provide: AuctionService, useValue: {getOrganizationAuctions: () => of([{event_id:'auction-1',event_datetime:'2030-01-02T20:30:00Z'}])} },
        { provide: AuthSessionService, useValue: { session: () => session } },
        { provide: CampaignService, useValue: {} },
        { provide: AssetDownloadService, useValue: {} },
        {
          provide: HomePageConfigurationService,
          useValue: {
            getDashboardInfo: () =>
              of({ open_campaigns: [{ qrcode_id: 'campaign', campaign: 'General Fund' }] }),
            getProfile: () => of({ geo_info: { time_zone_name: 'America/Los_Angeles' } }),
          },
        },
      ],
    });
    navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  }
  it('formats raw auction timestamps even when the API omits display strings', () => {
    setup();
    const page = TestBed.runInInjectionContext(() => new AuctionManagementPage());
    page.ngOnInit();
    expect(page.auctions()[0].event_datetime_str).toContain('01/02/2030');
    expect(page.auctions()[0].event_datetime_str).toContain('12:30 PM');
    expect(page.auctions()[0].event_datetime).toBe('2030-01-02T20:30:00Z');
  });
  it.each(['created', 'updated'])('retains the %s attribute save confirmation on the list', action => {
    setup();
    vi.spyOn(TestBed.inject(Router), 'getCurrentNavigation').mockReturnValue({extras:{state:{attributeSaved:action}}} as never);
    const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
    page.ngOnInit();
    expect(page.saveSuccess()).toBe(action === 'created' ? 'Attribute saved successfully.' : 'Attribute updated successfully.');
  });
  it.each(['', 'attribute-1'])('saves attribute %s with optional empty fields and passes success to the list', id => {
    setup();
    stores['saveOrganizationStoreAttribute'] = vi.fn(() => of({}));
    stores['updateOrganizationStoreAttribute'] = vi.fn(() => of({}));
    const page = TestBed.runInInjectionContext(() => new StoreAttributeEditPage());
    page.attributeId = id;
    page.addField();
    page.attributeForm.patchValue({name:'Size',description:'Choose size'});
    page.saveAttribute();
    expect(navigate).toHaveBeenCalledWith(['/store/attributes'], {state:{attributeSaved:id ? 'updated' : 'created'}});
    const call = stores[id ? 'updateOrganizationStoreAttribute' : 'saveOrganizationStoreAttribute'].mock.calls[0];
    expect(call.at(-1).attribute_fields).toEqual([]);
  });
  it('preserves attribute deletion feedback after asynchronous refresh and blocks system attributes', async () => {
    setup();
    const refresh = new Subject<unknown>();
    stores['deleteOrganizationStoreAttribute'] = vi.fn(() => of({}));
    stores['getOrganizationStoreAttributes'] = vi.fn(() => refresh);
    const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
    await page.deleteAttribute({attribute_id:'system',default:true});
    const systemWithoutFlag = {attribute_id:'system-owner',account_id:'00000000-0000-0000-0000-000000000000'};
    expect(page.isSystemAttribute(systemWithoutFlag)).toBe(true);
    await page.deleteAttribute(systemWithoutFlag);
    expect(page.isSystemAttribute({attribute_id:'custom',account_id:'org'})).toBe(false);
    expect(stores['deleteOrganizationStoreAttribute']).not.toHaveBeenCalled();
    await page.deleteAttribute({attribute_id:'custom'});
    refresh.next([]);
    expect(page.statusMessage()).toBe('Store attribute deleted successfully.');
    expect(page.statusType()).toBe('success');
  });
  it('opens the store QR link when the asset server blocks fetching', () => {
    setup();
    const downloads = {
      fetchBlob: vi.fn(() => throwError(() => new Error('CORS'))),
      save: vi.fn(),
      openFallback: vi.fn(),
    };
    Object.assign(TestBed.inject(AssetDownloadService), downloads);
    Object.assign(TestBed.inject(CampaignService), {
      getOrganizationDownload: vi.fn(() => of({ url: 'https://cdn.example.org/store.png' })),
    });
    const page = TestBed.runInInjectionContext(() => new StoreEditPage());
    page.storeId = 'store';
    page.loaded.set(true);
    page.storeOpen.set(true);
    page.download('qrcode');
    expect(downloads.openFallback).toHaveBeenCalledWith('https://cdn.example.org/store.png');
    expect(downloads.save).not.toHaveBeenCalled();
    expect(page.downloading()).toBe(false);
    expect(page.statusType()).toBe('info');
  });
  afterEach(() => TestBed.resetTestingModule());

  it.each([
    { status: false, message: 'Rejected' },
    { success: false },
    { Status: '400', Message: 'Bad request' },
    { errorType: 'Exception', errorMessage: '{"Message":"Duplicate store"}' },
    { message: 'Duplicate item name' },
  ])('rejects HTTP 200 business failures: %j', (response) => {
    expect(() => assertStoreResponse(response)).toThrow();
  });

  it('decodes nested detail envelopes', () => {
    expect(objectFromApi({ data: { storefront: { name: 'Shop' } } }, 'storefront')).toEqual({
      name: 'Shop',
    });
  });

  it('creates with General Fund as the default campaign and staff owner, blocks whitespace', () => {
    setup();
    const page = TestBed.runInInjectionContext(() => new StoreEditPage());
    page.ngOnInit();
    expect(page.storeForm.controls.campaign_id.value).toBe('campaign');
    page.storeForm.patchValue({ storeName: ' ', description: 'Goods' });
    page.saveStore();
    expect(stores['saveOrganizationStore']).not.toHaveBeenCalled();
    page.storeForm.patchValue({ storeName: 'Shop' });
    page.saveStore();
    expect(stores['saveOrganizationStore']).toHaveBeenCalledWith(
      expect.objectContaining({
        account_id: 'staff',
        owner_account_id: 'organization',
        campaign_id: 'campaign',
      }),
    );
    expect(navigate).toHaveBeenCalledWith(['/store'], { queryParams: {} });
  });

  it('does not treat an unconfirmed creation response as success', () => {
    setup();
    stores['saveOrganizationStore'].mockReturnValue(of({}));
    const page = TestBed.runInInjectionContext(() => new StoreEditPage());
    page.ngOnInit();
    page.storeForm.patchValue({ storeName: 'Shop', description: 'Goods' });
    page.saveStore();
    expect(navigate).not.toHaveBeenCalled();
    expect(page.statusType()).toBe('error');
  });

  it('scopes items and add actions to the route store rather than the first store', () => {
    setup({ storeid: 'selected' }, { storeTab: 'items' });
    const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
    page.ngOnInit();
    page.addStoreItem();
    expect(stores['getOrganizationStoreItems']).toHaveBeenCalledWith('organization', 'selected');
    expect(stores['getAllOrganizationStoreItems']).not.toHaveBeenCalled();
    expect(page.itemStoreId({ storefront_item_id: 'item' })).toBe('selected');
    expect(navigate).toHaveBeenCalledWith(['/store', 'selected', 'item', 'add']);
  });

  it('imports only items not already in the store using source IDs', () => {
    setup({ storeid: 'selected' });
    const page = TestBed.runInInjectionContext(() => new StoreEditPage());
    page.ngOnInit();
    page.loadImportItems();
    expect(page.importItems().map((item) => item.storefront_item_id)).toEqual(['new']);
    page.selectedImportIds.set(['new']);
    page.importSelectedItems();
    expect(stores['importOrganizationStoreItems']).toHaveBeenCalledWith('selected', {
      storefront_item_ids: ['new'],
    });
  });

  it('reads and writes inventory_field_items and rejects negative stock', () => {
    setup();
    const page = TestBed.runInInjectionContext(() => new StoreManagementPage());
    page.openInventory({ storefront_item_id: 'item' });
    page.saveInventory();
    expect(stores['updateOrganizationStoresItemInventoryData']).toHaveBeenCalledWith(
      'organization',
      'item',
      expect.objectContaining({
        storefront_item_id: 'item',
        inventory_field_items: [expect.objectContaining({ number_on_hand: 5 })],
      }),
    );
    page.inventoryRows.set([{ threshold: 0, number_on_hand: -1 }]);
    page.saveInventory();
    expect(stores['updateOrganizationStoresItemInventoryData']).toHaveBeenCalledTimes(1);
  });

  it('wraps product saves and prevents duplicate submissions', () => {
    setup({ storeid: 'selected' });
    const pending = new Subject();
    stores['saveOrganizationStoreItem'].mockReturnValue(pending);
    const page = TestBed.runInInjectionContext(() => new StoreItemEditPage());
    page.ngOnInit();
    page.previewUrl.set('https://example.test/image.png');
    page.storeForm.patchValue({
      name: 'Mug',
      description: 'Ceramic',
      price: 5,
      required_shipping_address: true,
    });
    page.saveStoreItem();
    page.saveStoreItem();
    expect(stores['saveOrganizationStoreItem']).toHaveBeenCalledTimes(1);
    expect(stores['saveOrganizationStoreItem']).toHaveBeenCalledWith(
      'selected',
      expect.objectContaining({
        storefront_items: [
          expect.objectContaining({
            name: 'Mug',
            require_shipping_address: true,
            storefront_id: 'selected',
            storefront_item_attributes: [],
          }),
        ],
      }),
    );
    pending.error(new Error('Rejected'));
    expect(page.saving()).toBe(false);
    expect(page.statusType()).toBe('error');
  });

  it('restores customer/shipping details and saves storefront_order', () => {
    setup({ orderid: 'order' });
    const page = TestBed.runInInjectionContext(() => new StoreOrderEditPage());
    page.ngOnInit();
    expect(page.statuses).toEqual(['paid', 'ordered', 'delivered']);
    expect(page.orderForm.controls.shippingAddress.value).toBe('1 Main');
    page.orderForm.patchValue({ status_state: 'delivered', tracking_number: 'new-track' });
    page.saveOrder();
    expect(stores['updateStoreOrderDetails']).toHaveBeenCalledWith('order', {
      storefront_order: expect.objectContaining({
        status_state: 'delivered',
        tracking_number: 'new-track',
        name_address: {
          name: 'Buyer',
          phone: '5555555555',
          address: { street_1: '1 Main', state: 'CA', postal_code: '90210' },
        },
      }),
    });
  });

  it('requires an explicit Type choice for new Store promos and preserves edit values', () => {
    setup();
    const page = TestBed.runInInjectionContext(() => new StorePromoCodeEditPage());
    expect(page.promoCodeForm.controls.type.value).toBe('');
    expect(page.promoCodeForm.controls.type.hasError('required')).toBe(true);
    expect(page.promoCodeForm.controls.activate_code.value).toBe(false);
    page.ready.set(true);
    page.savePromoCode();
    expect(page.promoCodeForm.controls.type.touched).toBe(true);
    expect(stores['saveOrganizationPromoCode']).not.toHaveBeenCalled();
    page.promoCodeForm.patchValue({ type: '$ Off', activate_code: true });
    expect(page.promoCodeForm.controls.type.valid).toBe(true);
    expect(page.promoCodeForm.controls.activate_code.value).toBe(true);
  });
  it('builds mixed store/item promo category groups in organization time', () => {
    setup();
    const page = TestBed.runInInjectionContext(() => new StorePromoCodeEditPage());
    page.ngOnInit();
    page.promoCodeForm.patchValue({
      applicableItems: ['other', 'item'],
      promocode: 'SAVE',
      description: 'Sale',
      start_date: new Date(2026, 8, 28),
      type: '% Discount',
      type_value: 10,
    });
    page.savePromoCode();
    expect(stores['saveOrganizationPromoCode']).toHaveBeenCalledWith(
      'organization',
      expect.objectContaining({
        promo_code: expect.objectContaining({
          category: null,
          start_date: '2026-09-28T07:00:00.000Z',
          category_groups: [
            expect.objectContaining({ category: 'store' }),
            expect.objectContaining({ category: 'store_item' }),
          ],
        }),
      }),
    );
  });

  it('converts organization calendar days across daylight saving offsets', () => {
    expect(storeDateToUtc(new Date(2026, 0, 15), 'America/Los_Angeles')).toBe(
      '2026-01-15T08:00:00.000Z',
    );
    expect(storeDateToUtc(new Date(2026, 6, 15), 'America/Los_Angeles')).toBe(
      '2026-07-15T07:00:00.000Z',
    );
    expect(storeDateFromUtc('2026-07-15T07:00:00Z', 'America/Los_Angeles')?.getDate()).toBe(15);
  });

  it('prevents creating purchasable POD items through the legacy Save action', () => {
    setup({ storeid: 'selected' });
    const page = TestBed.runInInjectionContext(() => new StoreItemEditPage());
    page.ngOnInit();
    page.previewUrl.set('https://images.test/mug.png');
    page.storeForm.patchValue({ name: 'Mug', description: 'Printed mug', price: 20, has_attributes: true, manage_inventory: true });
    page.setPodEnabled(true);
    page.saveStoreItem();
    expect(stores['saveOrganizationStoreItem']).not.toHaveBeenCalled();
    page.updatePodMapping(0, 'variantId', '123');
    page.saveStoreItem();
    expect(stores['saveOrganizationStoreItem']).not.toHaveBeenCalled();
    expect(page.storeForm.getRawValue()).toMatchObject({ required_shipping_address: true, has_attributes: false, manage_inventory: false });
    expect(page.statusMessage()).toContain('Publish Merchandise');
  });

  it('loads all provider mappings and explicitly clears them when switching to local fulfillment', () => {
    setup({ storeid: 'selected', storeitemid: 'item' });
    stores['getOrganizationStoreItemDetails'] = vi.fn(() => of({ name: 'Mug', description: 'Mug', price: 20, image_url: 'https://images.test/mug.png', print_on_demand: { variants: { printful: '123', regional: 'sku' } } }));
    stores['updateOrganizationStoreItem'] = vi.fn(() => of({}));
    const page = TestBed.runInInjectionContext(() => new StoreItemEditPage());
    page.ngOnInit();
    expect(page.podMappings()).toHaveLength(2);
    page.setPodEnabled(false);
    page.saveStoreItem();
    expect(stores['updateOrganizationStoreItem']).toHaveBeenCalledWith('selected', expect.objectContaining({ storefront_items: [expect.objectContaining({ print_on_demand: { variants: {} } })] }));
  });

  it('cancels stale country checks and requires saved mappings for availability', () => {
    setup({ storeid: 'selected', storeitemid: 'item' });
    stores['getOrganizationStoreItemDetails'] = vi.fn(() => of({ name: 'Mug', description: 'Mug', price: 20, print_on_demand: { variants: { printful: '123' } } }));
    const us = new Subject<unknown>();
    const gb = new Subject<unknown>();
    stores['getPrintOnDemandOptions'] = vi.fn().mockReturnValueOnce(us).mockReturnValueOnce(gb);
    const page = TestBed.runInInjectionContext(() => new StoreItemEditPage());
    page.ngOnInit();
    page.setPodCountry('US'); page.previewPodOptions();
    page.setPodCountry('GB'); page.previewPodOptions();
    us.next({ country_code: 'US', options: [] });
    expect(page.podOptions()).toBeNull();
    gb.next({ storefront_item_id: 'item', country_code: 'GB', print_on_demand: true, selected_provider: null, options: [] });
    expect(page.podOptions()?.country_code).toBe('GB');
    page.updatePodMapping(0, 'variantId', '456');
    expect(page.podOptions()).toBeNull();
    expect(page.canPreviewPod()).toBe(false);
  });

  it('keeps international POD shipping immutable while allowing order notes/status updates', () => {
    setup({ orderid: 'order' });
    stores['getStoreOrderDetails'] = vi.fn(() => of({ storefront_order_id: 'order', status_state: 'paid', name_address: { name: 'Buyer', address: { postal_code: 'SW1A 1AA', country_code: 'GB' } }, order_items: [{ name: 'Mug', print_on_demand: { variants: { printful: '123' } } }] }));
    const page = TestBed.runInInjectionContext(() => new StoreOrderEditPage());
    page.ngOnInit();
    expect(page.orderForm.controls.postal_code.disabled).toBe(true);
    page.orderForm.patchValue({ notes: 'Customer asked for tracking' });
    page.saveOrder();
    const request = stores['updateStoreOrderDetails'].mock.calls[0][1];
    expect(request.storefront_order.notes).toBe('Customer asked for tracking');
    expect(request.storefront_order).not.toHaveProperty('name_address');
    expect(request.storefront_order).not.toHaveProperty('email');
  });
});
