import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { SponsorDownloadsComponent } from './sponsor-downloads.component';
import { SponsorshipService } from '../sponsorship/sponsorship.service';
import { AssetDownloadService } from './asset-download.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Sponsor download controls', () => {
  const session = signal<any>({ accountId: 'individual' });
  const service = { downloadTrackedSponsorCampaign: vi.fn() };
  const assets = { fetchBlob: vi.fn(), save: vi.fn(), openFallback: vi.fn() };
  let component: SponsorDownloadsComponent;
  beforeEach(() => {
    vi.resetAllMocks();
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthSessionService, useValue: { session } },
        { provide: SponsorshipService, useValue: service },
        { provide: AssetDownloadService, useValue: assets },
      ],
    });
    component = TestBed.runInInjectionContext(() => new SponsorDownloadsComponent());
    component.campaignId = 'campaign';
    TestBed.tick();
  });
  it('downloads nested QR responses as files', () => {
    const blob = new Blob(['image'], { type: 'image/png' });
    service.downloadTrackedSponsorCampaign.mockReturnValue(
      of({ data: { download_url: 'https://example.org/qr.png' } }),
    );
    assets.fetchBlob.mockReturnValue(of(blob));
    component.download('qrcode');
    expect(service.downloadTrackedSponsorCampaign).toHaveBeenCalledWith('campaign', 'qrcode', '');
    expect(assets.save).toHaveBeenCalledWith(blob, 'qrcode');
    expect(component.busy()).toBe(false);
  });
  it('opens the file from the same download action when direct saving is blocked', () => {
    service.downloadTrackedSponsorCampaign.mockReturnValue(
      of({ poster_url: 'https://example.org/poster.pdf' }),
    );
    assets.fetchBlob.mockReturnValue(throwError(() => new Error('CORS')));
    component.message = 'Personal note';
    component.download('poster');
    expect(component.fallback()).toBe('https://example.org/poster.pdf');
    expect(assets.openFallback).toHaveBeenCalledExactlyOnceWith('https://example.org/poster.pdf');
    expect(component.message).toBe('Personal note');
    expect(assets.save).not.toHaveBeenCalled();
  });
  it('discards pending responses when the selected campaign changes', () => {
    const pending = new Subject<unknown>();
    service.downloadTrackedSponsorCampaign.mockReturnValue(pending);
    component.download('qrcode');
    component.campaignId = 'other';
    component.ngOnChanges();
    pending.next('https://example.org/stale.png');
    expect(assets.fetchBlob).not.toHaveBeenCalled();
    expect(component.busy()).toBe(false);
  });
});

vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
