import { describe, expect, it } from 'vitest';
import { inventoryDefaults, validateInventory, CampaignInventoryPage, CampaignInventoryRecord } from './campaign-inventory.model';
import { validateSupportContext, CampaignSupportContext } from './campaign-support.model';

describe('Channel management boundaries', () => {
  for (const channel of ['raffle', 'auction'] as const) {
    const row = { record_id: 'record', record_type: channel, organization_id: 'owner' } as CampaignInventoryRecord;
    const page: CampaignInventoryPage = { items: [row], total: 1, page: 1, page_size: 20, statuses: [], runway: 'dev', read_at: '2026-10-14T00:00:00Z' };
    it(`accepts ${channel} inventory and rejects other channels or owners`, () => {
      expect(validateInventory(page, inventoryDefaults(), channel)).toBe(page);
      expect(() => validateInventory(page, inventoryDefaults(), channel === 'raffle' ? 'auction' : 'raffle')).toThrow();
      expect(() => validateInventory(page, { ...inventoryDefaults(), organization_id: 'foreign' }, channel)).toThrow();
    });
    it(`verifies ${channel} support target identity`, () => {
      const context = { operator_id: 'operator', runway: 'dev', organization: { organization_id: 'owner', name: 'Owner', status_state: 'active', time_zone: 'America/Los_Angeles', currency: 'USD' }, record: { ...row, donation_count: 0 } } as CampaignSupportContext;
      expect(validateSupportContext(context, 'owner', 'record', channel)).toBe(context);
      expect(() => validateSupportContext(context, 'owner', 'foreign', channel)).toThrow();
      expect(() => validateSupportContext(context, 'owner', 'record', 'event')).toThrow();
    });
  }
});
