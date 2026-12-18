import { apiDate } from '../../shared/forms/api-date';
import type { StoreItem, StoreDraftSummary } from './store.service';

export function publishedRow(item: StoreItem, store: string) {
  const pod = Object.values(item.print_on_demand?.variants ?? {}).some(Boolean) ||
    Object.keys(item.print_on_demand?.options ?? {}).length > 0;
  const count = item.inventory_field_items?.length
    ? item.inventory_field_items.reduce((n, row) => n + Number(row.number_on_hand ?? 0), 0)
    : item.total_in_hand ?? item.totalInHand;
  return {
    store: store || item.storefront_id || item.store_id || '',
    itemId: item.storefront_item_id || item.store_item_id || item.id || '',
    name: item.name || 'Untitled item', price: item.price ?? item.amount ?? null,
    fulfillment: pod ? 'Print on Demand' : 'Inventory on Hand',
    inventory: pod ? 'Made to order' : !item.manage_inventory ? 'Not tracked' :
      count == null ? 'Unavailable' : count === 0 ? 'Out of stock' : count + ' in stock',
    item, draftId: '', saved: null, description: item.description
  };
}

export function draftRow(draft: StoreDraftSummary, store: string) {
  return {
    store, itemId: draft.item_id || '', draftId: draft.draft_id,
    name: draft.name?.trim() || 'Untitled draft', price: draft.price,
    fulfillment: draft.pod ? 'Print on Demand' : 'Inventory on Hand',
    saved: apiDate(draft.saved_at), description: '', item: null
  };
}
