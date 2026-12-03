import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { CampaignService } from '../campaign/campaign.service';
import { ReportingService } from '../reporting/reporting.service';
import {
  PlatformCampaign,
  campaignAttention,
  organizationDay,
  validateCampaignPage,
} from './platform-campaign.model';

const campaign: PlatformCampaign = {
  campaign_id: 'campaign',
  organization_id: 'organization',
  organization_name: 'Example',
  currency: 'USD',
  time_zone: 'America/Los_Angeles',
  received_amount: 200,
  percent_goal: 20,
  gifts: 3,
  name: 'Campaign',
  description: 'Description',
  status_state: 'running',
  create_date: '2026-10-12T01:00:00Z',
};
const page = { items: [campaign], next_cursor: '', runway: 'gany_dev' };
function setup(get: ReturnType<typeof vi.fn>) {
  TestBed.configureTestingModule({
    providers: [
      { provide: ApiClientService, useValue: { get } },
      { provide: ReportingService, useValue: {} },
    ],
  });
  return TestBed.inject(CampaignService);
}
describe('Platform campaign complete results', () => {
  it('follows empty filtered pages and deduplicates campaign IDs', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, items: [], next_cursor: 'a' }))
      .mockReturnValueOnce(of({ ...page, next_cursor: 'b' }))
      .mockReturnValueOnce(of(page));
    expect(await firstValueFrom(setup(get).getPlatformCampaigns())).toEqual([campaign]);
    expect(get).toHaveBeenNthCalledWith(2, '/operations/campaigns?cursor=a');
  });
  it('does not emit partial financial totals after a later-page failure', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, next_cursor: 'a' }))
      .mockReturnValueOnce(throwError(() => new Error('Denied')));
    await expect(firstValueFrom(setup(get).getPlatformCampaigns())).rejects.toThrow('Denied');
  });
  it('rejects cursor loops', async () => {
    const get = vi.fn().mockReturnValue(of({ ...page, next_cursor: 'a' }));
    await expect(firstValueFrom(setup(get).getPlatformCampaigns())).rejects.toThrow('incomplete');
  });
  it('rejects a cross-environment page', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, next_cursor: 'a' }))
      .mockReturnValueOnce(of({ ...page, runway: 'gany_prod' }));
    await expect(firstValueFrom(setup(get).getPlatformCampaigns())).rejects.toThrow('environment');
  });
  it('keeps organization listing on its original endpoint', async () => {
    const get = vi.fn().mockReturnValue(of([]));
    await firstValueFrom(setup(get).getCampaigns('org'));
    expect(get).toHaveBeenCalledExactlyOnceWith('/org/campaigns');
  });
  it('does not turn missing financial information into zero', () => {
    expect(() =>
      validateCampaignPage({ ...page, items: [{ ...campaign, received_amount: undefined! }] }),
    ).toThrow('incomplete');
  });
  it('interprets calendar filters using organization time zones', () => {
    expect(organizationDay(campaign.create_date, campaign.time_zone)).toBe('2026-10-11');
    expect(organizationDay(campaign.create_date, '')).toBe('');
  });
  it('reports setup checks without inventing payment or inactivity failures', () => {
    expect(campaignAttention(campaign, Date.now())).toEqual([]);
    expect(campaignAttention({ ...campaign, time_zone: '', description: '' }, Date.now())).toEqual([
      'Missing campaign information',
      'Organization time zone missing',
    ]);
  });
});
