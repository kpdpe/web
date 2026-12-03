import { TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { HomePageConfigurationPage } from './home-page-configuration.page';
import { HomePageConfigurationService } from './home-page-configuration.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { signal } from '@angular/core';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

// The embedded captain imports DialogModule; mock its vendor package as well.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe('Organization-home download snippets', () => {
  let page: HomePageConfigurationPage;
  const downloads = {
    getDownloadButtonHtml: vi.fn(),
    getDownloadIframeHtml: vi.fn(),
    getOrganizationDownload: vi.fn(),
  };
  const writeText = vi.fn();
  const assetDownloads = { fetchBlob: vi.fn(), save: vi.fn(), saveHtml: vi.fn(), openFallback: vi.fn((value: string) => {
    if (!/^https?:/.test(value)) throw new Error('The server returned an invalid download link.');
  }) };
  const session = signal({
    accountType: 'organization',
    organizationId: 'organization',
  });
  const route = {
    snapshot: { queryParamMap: convertToParamMap({ tab: 'downloads' }) },
  };
  const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

  beforeEach(() => {
    vi.resetAllMocks();
    session.set({
      accountType: 'organization',
      organizationId: 'organization',
    });
    localStorage.removeItem('communityId');
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: {
            session,
          },
        },
        { provide: HomePageConfigurationService, useValue: downloads },
        { provide: AssetDownloadService, useValue: assetDownloads },
        { provide: ActivatedRoute, useValue: route },
      ],
    });
    vi.spyOn(
      HomePageConfigurationPage.prototype as unknown as { load(): void },
      'load',
    ).mockImplementation(() => {});
    page = TestBed.runInInjectionContext(() => new HomePageConfigurationPage());
    page.qrcodeId.set('campaign');
    TestBed.tick();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    if (clipboardDescriptor) Object.defineProperty(navigator, 'clipboard', clipboardDescriptor);
    else Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('copies exact source HTML without executing or rewriting it', async () => {
    const html = '<iframe src="https://example.org/donate?a=1&b=2"></iframe>';
    page.downloadIframeHtml.set(html);
    writeText.mockResolvedValue(undefined);
    await page.copyDownloadCode('iframe');
    expect(writeText).toHaveBeenCalledWith(html);
    expect(page.statusKind()).toBe('success');
  });

  it('selects the downloads query tab while waiting for the real QR ID', () => {
    expect(page.activeTab()).toBe('downloads');
    expect(downloads.getOrganizationDownload).not.toHaveBeenCalled();
  });

  it('keeps the community hint ahead of the downloads query tab', () => {
    localStorage.setItem('communityId', 'community');
    const communityPage = TestBed.runInInjectionContext(() => new HomePageConfigurationPage());
    expect(communityPage.activeTab()).toBe('community');
    expect(localStorage.getItem('communityId')).toBeNull();
  });

  it('loads download snippets only after dashboard info supplies the general-fund QR ID', () => {
    const info = new Subject<unknown>();
    const service = TestBed.inject(HomePageConfigurationService);
    Object.assign(service, {
      getDashboardInfo: vi.fn(() => info),
      getProfile: vi.fn(() => of({})),
      getCampaignUpdates: vi.fn(() => of([])),
      getBulletinImages: vi.fn(() => of({ images: [] })),
      getBulletinVideos: vi.fn(() => of([])),
      getCampaignTeams: vi.fn(() => of([])),
      getIntakeSettings: vi.fn(() => of({})),
      getAllCommunities: vi.fn(() => of([])),
      getOrganizationCommunityJoinedList: vi.fn(() => of([])),
    });
    downloads.getDownloadButtonHtml.mockReturnValue(of('<a>Donate</a>'));
    downloads.getDownloadIframeHtml.mockReturnValue(of('<iframe></iframe>'));
    vi.mocked(
      HomePageConfigurationPage.prototype as unknown as { load(): void },
    ).load.mockRestore();
    const loadingPage = TestBed.runInInjectionContext(() => new HomePageConfigurationPage());
    TestBed.tick();
    expect(loadingPage.activeTab()).toBe('downloads');
    expect(loadingPage.qrcodeId()).toBe('');
    expect(downloads.getDownloadButtonHtml).not.toHaveBeenCalled();
    info.next({ general_fund_qrcode_id: 'resolved-general-fund' });
    TestBed.tick();
    expect(downloads.getDownloadButtonHtml).toHaveBeenCalledWith(
      'organization',
      'resolved-general-fund',
    );
    expect(downloads.getDownloadIframeHtml).toHaveBeenCalledWith(
      'organization',
      'resolved-general-fund',
    );
    expect(loadingPage.downloadButtonHtml()).toBe('<a>Donate</a>');
  });

  it('does not copy an empty snippet', async () => {
    await page.copyDownloadCode('button');
    expect(writeText).not.toHaveBeenCalled();
    expect(page.statusKind()).toBe('error');
  });

  it('retains the snippet and gives a manual fallback if clipboard permission fails', async () => {
    page.downloadButtonHtml.set('<a>Donate</a>');
    writeText.mockRejectedValue(new Error('Permission denied'));
    await page.copyDownloadCode('button');
    expect(page.downloadButtonHtml()).toBe('<a>Donate</a>');
    expect(page.statusMessage()).toContain('Select and copy');
    expect(page.copyingDownloadCode()).toBe(false);
  });

  it('blocks duplicate clipboard writes and ignores stale success messages', async () => {
    let complete!: () => void;
    writeText.mockReturnValue(
      new Promise<void>((resolve) => {
        complete = resolve;
      }),
    );
    page.downloadButtonHtml.set('<a>Donate</a>');
    const pending = page.copyDownloadCode('button');
    await page.copyDownloadCode('button');
    expect(writeText).toHaveBeenCalledTimes(1);
    page.qrcodeId.set('other');
    complete();
    await pending;
    expect(page.statusMessage()).not.toContain('copied');
  });

  it('keeps HTTP errors and malformed objects out of copyable code', () => {
    page.downloadButtonHtml.set('old');
    downloads.getDownloadButtonHtml.mockReturnValue(throwError(() => new Error('Failed')));
    downloads.getDownloadIframeHtml.mockReturnValue(of({ unexpected: 'not HTML' }));
    page.loadDownloads();
    expect(page.downloadButtonHtml()).toBe('');
    expect(page.downloadIframeHtml()).toBe('');
    expect(page.statusKind()).toBe('error');
  });

  it('preserves supported response envelopes and ignores a stale campaign response', () => {
    const pending = new Subject<unknown>();
    downloads.getDownloadButtonHtml.mockReturnValue(of({ html: '<a>Donate</a>' }));
    downloads.getDownloadIframeHtml.mockReturnValue(pending);
    page.loadDownloads();
    expect(downloads.getDownloadButtonHtml).toHaveBeenCalledWith('organization', 'campaign');
    expect(page.downloadButtonHtml()).toBe('<a>Donate</a>');
    page.qrcodeId.set('other');
    pending.next('<iframe></iframe>');
    expect(page.downloadIframeHtml()).toBe('');
  });

  it('rejects executable URLs and empty asset responses', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    downloads.getOrganizationDownload.mockReturnValue(of('javascript:alert(1)'));
    assetDownloads.fetchBlob.mockReturnValue(
      throwError(() => new Error('The server returned an invalid download link.')),
    );
    page.downloadAsset('campaign_poster', 'poster');
    expect(open).not.toHaveBeenCalled();
    expect(page.statusMessage()).toContain('invalid download link');
    downloads.getOrganizationDownload.mockReturnValue(of({ unexpected: true }));
    page.downloadAsset('donate_button', 'donate_button');
    expect(page.downloadButtonHtml()).toBe('');
    expect(page.statusMessage()).toContain('did not return');
  });

  it('uses the source general-download type and saves the fetched poster blob', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const blob = new Blob(['poster'], { type: 'application/pdf' });
    assetDownloads.fetchBlob.mockReturnValue(of(blob));
    downloads.getOrganizationDownload.mockReturnValue(of('https://example.org/poster.pdf'));
    page.downloadAsset('campaign_poster', 'poster');
    expect(downloads.getOrganizationDownload).toHaveBeenCalledWith(
      'organization',
      'campaign_poster',
      'campaign',
    );
    expect(assetDownloads.fetchBlob).toHaveBeenCalledWith('https://example.org/poster.pdf');
    expect(assetDownloads.save).toHaveBeenCalledWith(blob, 'poster');
    expect(open).not.toHaveBeenCalled();
    expect(page.downloadingAsset()).toBe(false);
  });

  it('cancels the blob read on campaign change and never saves a stale response', () => {
    const pending = new Subject<Blob>();
    downloads.getOrganizationDownload.mockReturnValue(of('https://example.org/qr'));
    assetDownloads.fetchBlob.mockReturnValue(pending);
    page.downloadAsset('contact_qrcode', 'qrcode');
    expect(pending.observed).toBe(true);
    page.qrcodeId.set('other');
    TestBed.tick();
    expect(pending.observed).toBe(false);
    pending.next(new Blob(['qr']));
    expect(assetDownloads.save).not.toHaveBeenCalled();
    expect(page.downloadingAsset()).toBe(false);
  });

  it('cancels URL lookup on tenant change and clears old snippets', () => {
    const pending = new Subject<unknown>();
    downloads.getOrganizationDownload.mockReturnValue(pending);
    page.downloadButtonHtml.set('<a>Old organization</a>');
    page.downloadAsset('campaign_poster', 'poster');
    session.set({ accountType: 'staff', organizationId: 'other-organization' });
    TestBed.tick();
    expect(pending.observed).toBe(false);
    expect(page.downloadButtonHtml()).toBe('');
    expect(assetDownloads.fetchBlob).not.toHaveBeenCalled();
  });

  it('cancels pending downloads when the page is destroyed', () => {
    const pending = new Subject<Blob>();
    downloads.getOrganizationDownload.mockReturnValue(of('https://example.org/qr'));
    assetDownloads.fetchBlob.mockReturnValue(pending);
    page.downloadAsset('campaign_qrcode', 'qrcode');
    TestBed.resetTestingModule();
    expect(pending.observed).toBe(false);
    expect(assetDownloads.save).not.toHaveBeenCalled();
  });

  it('offers the source file-link fallback when blob retrieval fails', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    downloads.getOrganizationDownload.mockReturnValue(of('https://example.org/qr'));
    assetDownloads.fetchBlob.mockReturnValue(
      throwError(() => new Error('Unable to download this asset. Please retry.')),
    );
    page.downloadAsset('campaign_qrcode', 'qrcode');
    expect(page.statusKind()).toBe('info');
    expect(assetDownloads.openFallback).toHaveBeenCalledWith('https://example.org/qr');
    expect(page.downloadingAsset()).toBe(false);
    expect(open).not.toHaveBeenCalled();
  });
});
