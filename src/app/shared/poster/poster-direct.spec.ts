import { TestBed } from '@angular/core/testing';
import { signal, SimpleChange } from '@angular/core';
import { of, Subject } from 'rxjs';
import { PosterEditorComponent } from './poster-editor.component';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { CampaignService } from '../../features/campaign/campaign.service';
import { EventService } from '../../features/event/event.service';
import { ClassService } from '../../features/class/class.service';
import { StoreService } from '../../features/store/store.service';
import { RaffleService } from '../../features/raffle/raffle.service';
import { AuctionService } from '../../features/auction/auction.service';
import { AssetDownloadService } from '../downloads/asset-download.service';

describe.each(['general-fund', 'campaign'] as const)('%s poster action', channel => {
  afterEach(() => TestBed.resetTestingModule());
  function setup() {
    const session = signal({ accountType: 'organization', organizationId: 'org' });
    const record = { qrcode_id: 'fund', poster_url: 'https://assets.example/poster.pdf' };
    const api = { get: vi.fn(() => of(channel === 'general-fund' ? { selected_campaign: record } : { campaigns: [record] })) };
    const blob = new Blob(['backend PDF'], { type: 'application/pdf' });
    const downloads = { fetchBlob: vi.fn(() => of(blob)), save: vi.fn(), openFallback: vi.fn() };
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session } },
      { provide: ApiClientService, useValue: api },
      { provide: AssetDownloadService, useValue: downloads },
      ...[CampaignService, EventService, ClassService, StoreService, RaffleService, AuctionService]
        .map(provide => ({ provide, useValue: {} })),
    ] });
    const component = TestBed.runInInjectionContext(() => new PosterEditorComponent());
    component.channel = channel;
    component.channelId = 'fund';
    return { component, api, downloads, blob };
  }
  it('saves the backend PDF without opening or rendering the editor', async () => {
    const { component, api, downloads, blob } = setup();
    await component.open();
    expect(component.opened()).toBe(false);
    expect(component.document).toBeNull();
    expect(api.get).toHaveBeenCalledWith(channel === 'general-fund' ? '/organization/org/dashboard/info' : '/org/campaigns');
    expect(downloads.fetchBlob).toHaveBeenCalledWith('https://assets.example/poster.pdf');
    expect(downloads.save).toHaveBeenCalledWith(blob, 'poster');
    expect(component.loading()).toBe(false);
  });
  it('ignores a completed download after switching records', async () => {
    const { component, downloads, blob } = setup();
    const pending = new Subject<Blob>();
    downloads.fetchBlob.mockReturnValue(pending);
    const request = component.open();
    await Promise.resolve();
    component.channelId = 'other';
    component.ngOnChanges({ channelId: new SimpleChange('fund', 'other', false) });
    expect(component.loading()).toBe(false);
    pending.next(blob);
    pending.complete();
    await request;
    expect(downloads.save).not.toHaveBeenCalled();
    expect(component.opened()).toBe(false);
  });
});
