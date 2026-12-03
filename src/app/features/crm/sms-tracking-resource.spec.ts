import { describe, it, expect } from 'vitest';
import { smsTrackingResource } from './sms-campaign.model';
describe('SMS giving resource selection', () => {
  it('keeps General Fund as an Offering in preview and send payloads', () => {
    expect(smsTrackingResource('offering:fund-id')).toEqual({resource_id:'fund-id',resource_type:'offering'});
  });
  it('preserves existing Campaign identifiers', () => {
    expect(smsTrackingResource('campaign-id')).toEqual({resource_id:'campaign-id',resource_type:'campaign'});
  });
});
