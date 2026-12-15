import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { EmailResourceCatalogService } from './email-resource-catalog.service';
import { HomePageConfigurationService } from '../../features/home-page-configuration/home-page-configuration.service';
import { CampaignService } from '../../features/campaign/campaign.service';
import { StoreService } from '../../features/store/store.service';
import { EventService } from '../../features/event/event.service';
import { RaffleService } from '../../features/raffle/raffle.service';
import { AuctionService } from '../../features/auction/auction.service';
import { ClassService } from '../../features/class/class.service';

describe('General Fund email resource', () => {
  function setup(info: Record<string, unknown>, url = 'https://give.example.org/donate/fund-a') {
    const dashboard = { getDashboardInfo: vi.fn(() => of(info)) };
    const campaigns = { getQRCodeURL: vi.fn(() => of(url)) };
    TestBed.configureTestingModule({ providers: [
      { provide: HomePageConfigurationService, useValue: dashboard },
      { provide: CampaignService, useValue: campaigns },
      ...[StoreService, EventService, RaffleService, AuctionService, ClassService]
        .map(provide => ({ provide, useValue: {} })),
    ] });
    return { service: TestBed.inject(EmailResourceCatalogService), dashboard, campaigns };
  }

  it('loads only the selected organization’s persisted fund and donation URL', async () => {
    const { service, dashboard, campaigns } = setup({ general_fund_qrcode_id: 'fund-a' });
    expect(await firstValueFrom(service.load('org-a', 'general-fund'))).toEqual([
      { id: 'fund-a', name: 'General Fund', kind: 'general-fund', url: 'https://give.example.org/donate/fund-a' },
    ]);
    expect(dashboard.getDashboardInfo).toHaveBeenCalledWith('org-a');
    expect(campaigns.getQRCodeURL).toHaveBeenCalledWith('fund-a');
  });

  it('does not invent a fund when the organization has none', async () => {
    const { service, campaigns } = setup({});
    expect(await firstValueFrom(service.load('org-a', 'general-fund'))).toEqual([]);
    expect(campaigns.getQRCodeURL).not.toHaveBeenCalled();
  });

  it('rejects missing organization context and unsafe donation URLs', async () => {
    const { service, dashboard } = setup({ general_fund_qrcode_id: 'fund-a' }, 'javascript:alert(1)');
    await expect(firstValueFrom(service.load('', 'general-fund'))).rejects.toThrow('Select an organization');
    expect(dashboard.getDashboardInfo).not.toHaveBeenCalled();
    await expect(firstValueFrom(service.load('org-a', 'general-fund'))).rejects.toThrow('donation URL is unavailable');
  });
});


describe('Event email resource identity', () => {
  it('uses the event ID rather than its linked campaign for preview and delivery', async () => {
    const events = { getOrganizationEvents: vi.fn(() => of({ events: [{ event_id: 'event-1', campaign_id: 'campaign-1', name: 'Summer Picnic' }] })) };
    TestBed.configureTestingModule({ providers: [
      { provide: EventService, useValue: events },
      ...[HomePageConfigurationService, CampaignService, StoreService, RaffleService, AuctionService, ClassService]
        .map(provide => ({ provide, useValue: {} })),
    ] });
    const service = TestBed.inject(EmailResourceCatalogService);
    expect(await firstValueFrom(service.load('org-1', 'event'))).toEqual([
      { id: 'event-1', name: 'Summer Picnic', kind: 'event', imageUrl: undefined },
    ]);
    expect(events.getOrganizationEvents).toHaveBeenCalledWith('org-1');
  });
});
