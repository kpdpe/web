import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { ChannelDownloadsComponent } from './channel-downloads.component';
import { QrDownloadComponent } from './qr-download.component';
import { ChannelDownloadNoticeComponent } from './channel-download-notice.component';
import { CampaignService } from '../../features/campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from './asset-download.service';

describe('Channel download rule', () => {
  const session = signal<{ accountType: string; organizationId: string } | null>(null);
  const api = { getOrganizationDownload: vi.fn() };
  const assets = { fetchBlob: vi.fn(), save: vi.fn() };
  beforeEach(() => {
    vi.resetAllMocks();
    session.set({ accountType: 'staff', organizationId: 'org' });
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthSessionService, useValue: { session } },
        { provide: CampaignService, useValue: api },
        { provide: AssetDownloadService, useValue: assets },
      ],
    });
  });

  for (const channel of ['event', 'class', 'raffle'] as const) {
    it.each([false, true, undefined])(
      channel + ' retains QR and iframe downloads when open=%s',
      (open) => {
        const page = TestBed.runInInjectionContext(() => new ChannelDownloadsComponent());
        const qr = TestBed.runInInjectionContext(() => new QrDownloadComponent());
        TestBed.tick();
        page.channel = channel;
        page.downloadId = 'saved';
        page.open = open;
        const html = '<iframe src="https://example.org/' + channel + '"></iframe>';
        api.getOrganizationDownload.mockReturnValue(of(html));
        page.downloadBlock();
        expect(api.getOrganizationDownload).toHaveBeenLastCalledWith('org', channel + '_block', 'saved');
        expect(page.snippet()).toEqual({ code: html, filename: channel + '_block' });

        qr.organizationId = 'org';
        qr.downloadType = channel;
        qr.downloadId = 'saved';
        qr.open = open;
        const blob = new Blob(['qr'], { type: 'image/png' });
        api.getOrganizationDownload.mockReturnValue(of('https://example.org/qr.png'));
        assets.fetchBlob.mockReturnValue(of(blob));
        expect(qr.available()).toBe(true);
        qr.download();
        expect(api.getOrganizationDownload).toHaveBeenLastCalledWith('org', channel, 'saved');
        expect(assets.save).toHaveBeenCalledWith(blob, 'qrcode');
      },
    );
  }

  it('uses a saved QR asset without regenerating it', () => {
    const qr = TestBed.runInInjectionContext(() => new QrDownloadComponent());
    TestBed.tick();
    qr.open = false;
    qr.assetUrl = 'https://example.org/saved.png';
    assets.fetchBlob.mockReturnValue(of(new Blob(['qr'])));
    qr.download();
    expect(api.getOrganizationDownload).not.toHaveBeenCalled();
    expect(assets.save).toHaveBeenCalled();
  });

  it('keeps missing records unavailable and explains empty blocks', () => {
    const page = TestBed.runInInjectionContext(() => new ChannelDownloadsComponent());
    TestBed.tick();
    page.downloadBlock();
    expect(api.getOrganizationDownload).not.toHaveBeenCalled();
    page.downloadId = 'saved';
    api.getOrganizationDownload.mockReturnValue(of(''));
    page.downloadBlock();
    expect(page.snippet()).toBeNull();
    expect(page.error()).toContain('unavailable');
  });

  it('cancels pending HTML downloads when the account changes', () => {
    const page = TestBed.runInInjectionContext(() => new ChannelDownloadsComponent());
    TestBed.tick();
    const pending = new Subject<unknown>();
    api.getOrganizationDownload.mockReturnValue(pending);
    page.downloadId = 'saved';
    page.downloadBlock();
    session.set(null);
    TestBed.tick();
    expect(pending.observed).toBe(false);
    expect(page.snippet()).toBeNull();
  });

  it('provides one notice covering all links for a closed channel', () => {
    const notice = new ChannelDownloadNoticeComponent();
    notice.channel = 'class';
    notice.activity = 'registrations';
    notice.open = false;
    expect(notice.text).toContain('You can download');
    expect(notice.text).toContain('registrations are unavailable');
    expect(notice.text).toContain('all download links');
  });
});

vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
