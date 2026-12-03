import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';
import { CampaignEditPage } from './campaign-edit.page';
import { CampaignListPage } from './campaign-list.page';
import { CampaignService } from './campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);

// The embedded captain imports DialogModule; mock its vendor package as well.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe('Campaign downloads', () => {
  const session = signal<{
    accountType: string;
    organizationId: string;
  } | null>(null);
  const api = { getOrganizationDownload: vi.fn() };
  const assets = { fetchBlob: vi.fn(), save: vi.fn(), saveHtml: vi.fn(), openFallback: vi.fn() };
  let page: CampaignEditPage;
  const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

  beforeEach(() => {
    vi.resetAllMocks();
    session.set({ accountType: 'staff', organizationId: 'org' });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthSessionService, useValue: { session } },
        { provide: CampaignService, useValue: api },
        { provide: AssetDownloadService, useValue: assets },
      ],
    });
    page = TestBed.runInInjectionContext(() => new CampaignEditPage());
    page.campaignId.set('campaign');
    TestBed.tick();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    if (clipboardDescriptor) Object.defineProperty(navigator, 'clipboard', clipboardDescriptor);
    else Reflect.deleteProperty(navigator, 'clipboard');
  });

  it.each([
    ['campaign_poster', 'poster'],
    ['campaign_qrcode', 'qrcode'],
    ['contact_qrcode', 'qrcode'],
  ] as const)('downloads %s as a blob for the staff organization', (type, kind) => {
    const blob = new Blob(['file']);
    api.getOrganizationDownload.mockReturnValue(of('https://example.org/file'));
    assets.fetchBlob.mockReturnValue(of(blob));
    page.downloadAsset(type, kind);
    expect(api.getOrganizationDownload).toHaveBeenCalledWith('org', type, 'campaign');
    expect(assets.save).toHaveBeenCalledWith(blob, kind);
    expect(page.downloadingAsset()).toBe(false);
  });

  it.each(['donate_page', 'contact_block', 'donate_block'])(
    'uses the source %s endpoint and preserves exact HTML',
    (type) => {
      const html = '<iframe src="https://example.org?a=1&b=2"></iframe>';
      api.getOrganizationDownload.mockReturnValue(of({ html }));
      page.downloadAsset(type, 'iframe');
      expect(api.getOrganizationDownload).toHaveBeenCalledWith('org', type, 'campaign');
      expect(page.downloadOutput()).toBe(html);
      expect(page.downloadSnippet()).toEqual({ code: html, filename: type });
      expect(assets.saveHtml).not.toHaveBeenCalled();
      expect(assets.fetchBlob).not.toHaveBeenCalled();
    },
  );

  it.each(['closed', 'expired', 'created', 'scheduled', 'pending'])(
    'shows a notice covering every download for a %s campaign',
    (status_state) => {
      const editable = page as unknown as { applyCampaign(campaign: object): void };
      editable.applyCampaign({ status_state });
      expect(page.campaignDownloadNotice()).toContain('You can download its materials');
      expect(page.campaignDownloadNotice()).toContain('poster, QR code, donation button, and donation-page iframe');
      expect(page.campaignDownloadNotice()).toContain(
        status_state === 'closed' || status_state === 'expired' ? 'reopened' : 'opened',
      );
      editable.applyCampaign({ status_state: 'open' });
      expect(page.campaignDownloadNotice()).toBe('');
    },
  );

  it('does not turn malformed responses into copyable text', () => {
    api.getOrganizationDownload.mockReturnValue(of({ data: { error: 'bad' } }));
    page.downloadAsset('donate_button', 'donate_button');
    expect(page.downloadOutput()).toBe('');
    expect(page.statusType()).toBe('error');
  });

  it('cancels URL lookup on logout', () => {
    const pending = new Subject<unknown>();
    api.getOrganizationDownload.mockReturnValue(pending);
    page.downloadAsset('campaign_poster', 'poster');
    session.set(null);
    TestBed.tick();
    expect(pending.observed).toBe(false);
    expect(page.downloadingAsset()).toBe(false);
  });

  it('ignores a stale blob even before the context effect runs', () => {
    const pending = new Subject<Blob>();
    api.getOrganizationDownload.mockReturnValue(of('https://example.org/file'));
    assets.fetchBlob.mockReturnValue(pending);
    page.downloadAsset('campaign_poster', 'poster');
    page.campaignId.set('other');
    pending.next(new Blob(['stale']));
    expect(assets.save).not.toHaveBeenCalled();
    TestBed.tick();
    expect(pending.observed).toBe(false);
  });

  it('cancels on destruction and on a replacement download', () => {
    const first = new Subject<Blob>();
    const second = new Subject<Blob>();
    api.getOrganizationDownload.mockReturnValue(of('https://example.org/file'));
    assets.fetchBlob.mockReturnValueOnce(first).mockReturnValueOnce(second);
    page.downloadAsset('campaign_poster', 'poster');
    page.downloadAsset('campaign_qrcode', 'qrcode');
    expect(first.observed).toBe(false);
    TestBed.resetTestingModule();
    expect(second.observed).toBe(false);
  });

  it('handles failed downloads and allows retry', () => {
    api.getOrganizationDownload.mockReturnValue(throwError(() => new Error('Failed')));
    page.downloadAsset('campaign_poster', 'poster');
    expect(page.statusType()).toBe('error');
    expect(page.downloadingAsset()).toBe(false);
  });

  it('copies exact code and retains a manual fallback after clipboard denial', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    page.downloadOutput.set('<a>Donate</a>');
    await page.copyDownloadCode();
    expect(writeText).toHaveBeenCalledWith('<a>Donate</a>');
    writeText.mockRejectedValue(new Error('Denied'));
    await page.copyDownloadCode();
    expect(page.downloadOutput()).toBe('<a>Donate</a>');
    expect(page.statusMessage()).toContain('Select and copy');
    expect(page.copyingDownloadCode()).toBe(false);
  });
});

describe('Campaign list poster download', () => {
  const session = signal({
    accountType: 'organization',
    organizationId: 'org',
    accountId: 'actor',
  });
  const api = { getCampaigns: vi.fn(), getSponsorPoster: vi.fn() };
  const assets = { fetchBlob: vi.fn(), save: vi.fn() };
  let page: CampaignListPage;

  beforeEach(() => {
    vi.resetAllMocks();
    api.getCampaigns.mockReturnValue(of([]));
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthSessionService, useValue: { session } },
        { provide: CampaignService, useValue: api },
        { provide: AssetDownloadService, useValue: assets },
      ],
    });
    page = TestBed.runInInjectionContext(() => new CampaignListPage());
    TestBed.tick();
  });

  it('saves the returned poster blob', () => {
    const blob = new Blob(['poster']);
    api.getSponsorPoster.mockReturnValue(of({ poster_url: 'https://example.org/poster' }));
    assets.fetchBlob.mockReturnValue(of(blob));
    page.downloadPoster('campaign');
    expect(api.getSponsorPoster).toHaveBeenCalledWith('campaign', {
      account_id: 'actor',
      message: '',
    });
    expect(assets.save).toHaveBeenCalledWith(blob, 'poster');
    expect(page.downloadingPoster()).toBe(false);
  });

  it('honors source email notification responses without fetching a file', () => {
    api.getSponsorPoster.mockReturnValue(of({ email_notification: true }));
    page.downloadPoster('campaign');
    expect(page.statusMessage()).toContain('sent to your email');
    expect(assets.fetchBlob).not.toHaveBeenCalled();
    expect(page.downloadingPoster()).toBe(false);
  });

  it('rejects missing URLs and cancels on context change', () => {
    api.getSponsorPoster.mockReturnValue(of({}));
    page.downloadPoster('campaign');
    expect(page.statusType()).toBe('error');
    const pending = new Subject<Blob>();
    api.getSponsorPoster.mockReturnValue(of({ poster_url: 'https://example.org/poster' }));
    assets.fetchBlob.mockReturnValue(pending);
    page.downloadPoster('campaign');
    session.set({
      accountType: 'staff',
      organizationId: 'other',
      accountId: 'actor',
    });
    TestBed.tick();
    expect(pending.observed).toBe(false);
    expect(assets.save).not.toHaveBeenCalled();
  });
});
