import { CampaignRecordType } from './campaign-support.model';

export const CREATION_PATHS = [
  { text: 'All creation paths', value: '' },
  { text: 'Expert', value: 'expert' },
  { text: 'AI Guided', value: 'ai_guided' },
  { text: 'AI Assistant Journey', value: 'ai_assistant_journey' },
  { text: 'AI Recommended General Fund', value: 'onboarding_ai_recommendation' },
];
export interface CampaignInventoryRecord {
  record_id: string; record_type: CampaignRecordType; organization_id: string;
  name: string; organization_name: string; status_state: string; creation_source: string;
  created_at: string | null; start_at: string | null; end_at: string | null;
  total_raised: number | null; currency: string; time_zone: string | null;
  public_url: string | null; poster_url: string | null; qrcode_url: string | null;
}
export interface CampaignInventoryPage {
  items: CampaignInventoryRecord[]; total: number; page: number; page_size: number;
  statuses: string[]; runway: string; read_at: string;
}
export interface CampaignInventoryFilters {
  search: string; organization_id: string; type: string; status: string; source: string;
  created_from: string; created_to: string; end_from: string; end_to: string;
  page: number; page_size: number; sort: string; direction: string;
}
export const inventoryDefaults = (): CampaignInventoryFilters => ({
  search: '', organization_id: '', type: '', status: '', source: '',
  created_from: '', created_to: '', end_from: '', end_to: '',
  page: 1, page_size: 20, sort: 'created_at', direction: 'descending',
});
export function validateInventory(page: CampaignInventoryPage, filters: CampaignInventoryFilters, channel: 'campaign' | 'event' | 'raffle' | 'auction' | 'store' | 'class' = 'campaign'): CampaignInventoryPage {
  if (!page || !Array.isArray(page.items) || !Array.isArray(page.statuses) ||
      !Number.isSafeInteger(page.total) || page.total < 0 || !page.runway || !page.read_at ||
      page.page !== filters.page || page.page_size !== filters.page_size || page.items.length > filters.page_size ||
      page.items.some(row => !row.record_id || !row.organization_id ||
        !(channel !== 'campaign' ? [channel] : ['campaign', 'general_fund']).includes(row.record_type) ||
        (filters.organization_id && row.organization_id !== filters.organization_id)) ||
      new Set(page.items.map(row => `${row.record_type}:${row.record_id}`)).size !== page.items.length) {
    throw new Error('The campaign inventory returned an incomplete response. Please retry.');
  }
  return page;
}
