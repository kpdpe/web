import { StoreService } from '../store/store.service';
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ DatePickerModule: class {}, DatePickerComponent: class {}, DateTimePickerModule: class {}, DateTimePickerComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {}, SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, RowDDService: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {}, MultiSelectModule: class {}, MultiSelectComponent: class {} }));
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { StoreJourneyComponent } from './store-journey.component';
import { RafflePrizesComponent } from './raffle-prizes.component';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { DEFAULT_STORE_IMAGE, DEFAULT_STORE_PRODUCT_IMAGE, recommendedJourneyImage } from './journey-image';
function card(): StoreJourneyComponent {
  TestBed.configureTestingModule({ providers: [{ provide: StoreService, useValue: { getOrganizationStoreAttributes: () => of({ storeItemAttributesList: [] }) } },{ provide: AuthSessionService, useValue: { session: () => null } }, { provide: HomePageConfigurationService, useValue: { getDashboardInfo: () => of({ open_campaigns: [] }) } }] });
  const c = TestBed.runInInjectionContext(() => new StoreJourneyComponent());
  c.type = 'store_recommendation'; c.data = { journey_instance_id: 'journey', conversation_id: 'conversation', result: { recommended_values: { name: 'Youth Store', description: 'Support youth', campaign_id: 'campaign', items: [{ client_item_id: 'item', name: 'Shirt', price: 25, number_on_hand: 10 }] } } }; c.ngOnChanges(); return c;
}
afterEach(() => TestBed.resetTestingModule());
it('uses generated images first, with a default on missing or failed image', () => {
 const c = card(); expect(c.image).toBe(DEFAULT_STORE_IMAGE); c.data['result']['image_url'] = 'https://example.com/generated.png'; expect(c.image).toContain('generated.png'); c.imageFailed(); expect(c.image).toBe(DEFAULT_STORE_IMAGE);
 expect(recommendedJourneyImage({ image_url: 'javascript:bad' }, {}, DEFAULT_STORE_IMAGE, new Set())).toBe('');
});
it('does not replace staged values during an image-only refresh', () => {
 const c = card(); c.values['name'] = 'Local change'; c.data['result']['image_url'] = 'https://example.com/new.png'; c.ngOnChanges(); expect(c.values['name']).toBe('Local change');
});
it('cancel discards modal edits and create carries the reviewed values', () => {
 const c = card(); c.edit(); c.draft!['name'] = 'Cancelled'; c.cancel(); expect(c.values['name']).toBe('Youth Store'); const emit = vi.spyOn(c.action, 'emit'); c.submit({ action_type: 'generate_store_draft' }); expect(emit).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({ 'channel-data-updates': expect.objectContaining({ campaign_id: 'campaign' }) }) }));
});
it('defaults campaign association on the server while blocking empty items and duplicate submissions', () => {
 const c = card(); const emit = vi.spyOn(c.action, 'emit'); c.values['campaign_id'] = ''; c.submit({ action_type: 'generate_store_draft' }); expect(emit).toHaveBeenCalled(); expect(c.draft).toBeNull(); emit.mockClear(); c.values['items'] = []; c.submit({ action_type: 'generate_store_draft' }); expect(emit).not.toHaveBeenCalled(); c.busy = true; c.submit({ action_type: 'publish_store' }); expect(emit).not.toHaveBeenCalled();
});
it('uses review update and undo actions without resending stale values for undo', () => {
 const c = card(); c.type = 'store_draft_review'; const emit = vi.spyOn(c.action, 'emit'); c.itemsChanged({ prizes: [{ name: 'Mug', price: 15 }] }); expect(emit).toHaveBeenLastCalledWith(expect.objectContaining({ action_type: 'edit_store_draft' })); c.submit({ action_type: 'undo_store_draft' }); expect(emit.mock.lastCall?.[0]?.['payload']['channel-data-updates']).toBeUndefined();
});
it('uses the shared item editor with cents, shipping, stable IDs and no raffle fields', () => {
 const c = new RafflePrizesComponent(); c.channel = 'store'; c.open(); c.draft!['name'] = 'Mug'; c.draft!['price'] = 19.95; c.draft!['number_on_hand'] = 20; const emit = vi.spyOn(c.changed, 'emit'); c.save(); const item = emit.mock.calls[0][0]!.prizes[0]; expect(item['price']).toBe(19.95); expect(item['client_item_id']).toBeTruthy(); expect(item['require_shipping_address']).toBe(true); expect(item['estimated_value']).toBeUndefined();
});
it('option inventory remains intact through editing, and Cancel does not mutate the source', () => {
 const c = new RafflePrizesComponent(); c.channel = 'store'; c.prizes = [{ client_item_id: 'i', name: 'Shirt', price: 20, number_on_hand: 0, manage_inventory: true, storefront_item_attributes: [{ name: 'Size', fields: [{ label: 'M', available: true }] }], inventory_field_items: [{ key_values: [{ key: 'Size', value: 'M' }], number_on_hand: 7 }] }]; c.open(0); c.draft!['inventory_field_items'][0].number_on_hand = 9; c.cancel(); expect(c.prizes[0]['inventory_field_items'][0].number_on_hand).toBe(7); c.open(0); const emit = vi.spyOn(c.changed, 'emit'); c.save(); expect(emit.mock.calls[0][0]!.prizes[0]['inventory_field_items'][0].number_on_hand).toBe(7);
});
it('rejects negative and fractional inventory and invalid prices', () => {
 const c = new RafflePrizesComponent(); c.channel = 'store'; c.open(); c.draft!['name'] = 'Mug'; const emit = vi.spyOn(c.changed, 'emit'); for (const price of [0, -1, 1.001]) { c.draft!['price'] = price; c.save(); } c.draft!['price'] = 2; c.draft!['number_on_hand'] = 1.5; c.save(); expect(emit).not.toHaveBeenCalled();
});

it('uses the product placeholder for missing and legacy banner thumbnails without replacing real artwork', () => {
 const itemEditor = new RafflePrizesComponent(); itemEditor.channel = 'store';
 expect(itemEditor.image({})).toBe(DEFAULT_STORE_PRODUCT_IMAGE);
 expect(itemEditor.image({ image_url: DEFAULT_STORE_IMAGE })).toBe(DEFAULT_STORE_PRODUCT_IMAGE);
 expect(itemEditor.image({ image_url: 'https://example.com/product.png' })).toBe('https://example.com/product.png');
 expect(itemEditor.image({ image: 'uploaded' })).toBe('data:image/jpeg;base64,uploaded');
 const image = document.createElement('img'); image.src = 'https://example.com/broken.png';
 itemEditor.itemImageFailed({ target: image } as unknown as Event);
 expect(image.getAttribute('src')).toBe(DEFAULT_STORE_PRODUCT_IMAGE);
});

it('copies catalog attributes into the staged item and leaves catalog unchanged', () => {
 const c = new RafflePrizesComponent(); c.channel = 'store'; c.storeAttributes = [{ name: 'Colors', storefront_item_attribute_id: 'colors', fields: [{ label: 'Blue', available: true }] }]; c.open(); c.selectAttribute('Colors'); c.selectAttribute('Colors'); expect(c.attributeEditors.length).toBe(1); expect(c.applyAttributes()).toBe(true); expect(c.draft!['storefront_item_attributes'][0].storefront_item_attribute_id).toBe('colors'); c.attributeEditors[0].options = 'Red'; c.applyAttributes(); expect(c.storeAttributes[0]['fields'][0].label).toBe('Blue'); c.draft!['has_attributes'] = false; c.applyAttributes(); expect(c.draft!['storefront_item_attributes']).toEqual([]); c.cancel(); expect(c.prizes).toEqual([]);
});

it('defaults the campaign editor to General Fund and stages campaign changes until Save', () => {
 const c = card(); c.values['campaign_id'] = ''; c.edit(); expect(c.draft!['campaign_id']).toBe('__general_fund'); c.draft!['campaign_id'] = 'another'; c.cancel(); expect(c.values['campaign_id']).toBe(''); c.edit(); c.draft!['campaign_id'] = 'another'; const emit = vi.spyOn(c.action, 'emit'); c.save(); expect(emit).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({ 'channel-data-updates': expect.objectContaining({ campaign_id: 'another' }) }) }));
});

it('updates selected combinations and restores stock when an option is selected again', () => {
 const c = new RafflePrizesComponent(); c.channel = 'store'; c.prizes = [{ name: 'Shirt', price: 20, number_on_hand: 0, manage_inventory: true, storefront_item_attributes: [{ name: 'Size', fields: [{ label: 'S', available: true }, { label: 'M', available: true }] }], inventory_field_items: [{ key_values: [{ key: 'Size', value: 'S' }], number_on_hand: 8 }, { key_values: [{ key: 'Size', value: 'M' }], number_on_hand: 12 }] }]; c.open(0); c.toggleOption(0, 'M'); expect(c.draft!['inventory_field_items'].length).toBe(1); c.toggleOption(0, 'M'); expect(c.draft!['inventory_field_items'][1].number_on_hand).toBe(12); c.cancel(); expect(c.prizes[0]['inventory_field_items'].length).toBe(2);
});

it('keeps guided Store edits local while retaining Assistant save actions', () => {
  const component = card();
  const emit = vi.spyOn(component.action, 'emit');
  component.guided = true;
  component.itemsChanged({ prizes: [{ name: 'Updated gift', price: 30 }] });
  expect(component.items[0]['price']).toBe(30);
  expect(emit).not.toHaveBeenCalled();
  expect(component.footerActions).toEqual([]);
  component.guided = false;
  component.itemsChanged({ prizes: [{ name: 'Assistant gift', price: 40 }] });
  expect(emit).toHaveBeenCalledWith(expect.objectContaining({ action_type: 'modify_store_recommendation' }));
});

it('blocks Store publication while its requested image is pending, but allows the draft', () => {
  const c = card();
  c.data['result']['image_status'] = 'pending';
  const emit = vi.spyOn(c.action, 'emit');
  c.submit({ action_type: 'publish_store' });
  expect(emit).not.toHaveBeenCalled();
  c.submit({ action_type: 'generate_store_draft' });
  expect(emit).toHaveBeenCalledOnce();
  c.publicationImageReady = true;
  c.submit({ action_type: 'publish_store' });
  expect(emit).toHaveBeenCalledTimes(2);
});
