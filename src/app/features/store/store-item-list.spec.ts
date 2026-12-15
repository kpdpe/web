import { publishedRow, draftRow } from './store-item-list';

describe('Combined store item list', () => {
  it('sums tracked stock and distinguishes zero from untracked stock', () => {
    const item = { manage_inventory: true, inventory_field_items: [{number_on_hand: 10}, {number_on_hand: 35}] };
    expect(publishedRow(item, 's').inventory).toBe('45 in stock');
    expect(publishedRow({manage_inventory: true, totalInHand: 0}, 's').inventory).toBe('Out of stock');
    expect(publishedRow({manage_inventory: false, totalInHand: 0}, 's').inventory).toBe('Not tracked');
    expect(publishedRow({print_on_demand: {variants: {}}}, 's').fulfillment).toBe('Inventory on Hand');
  });

  it('shows made to order only for provider-backed products', () => {
    const row = publishedRow({print_on_demand: {variants: {printful: '123'}}, total_in_hand: 0}, 's');
    expect(row.inventory).toBe('Made to order');
    expect(row.fulfillment).toBe('Print on Demand');
  });

  it('keeps private edit drafts separate from their published item', () => {
    const row = draftRow({ draft_id: 'a', item_id: 'published', name: '', pod: false,
      price: null, saved_at: '2026-12-12T12:30:00Z' }, 's');
    expect(row).toMatchObject({draftId: 'a', itemId: 'published', store: 's', name: 'Untitled draft', item: null});
    expect(row.saved.toISOString()).toEqual('2026-12-12T12:30:00.000Z');
  });
});
