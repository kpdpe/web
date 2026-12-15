import { arrayFromApi } from '../../core/api/api-response';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { HomePageConfigurationService } from '../../features/home-page-configuration/home-page-configuration.service';
import { CampaignService } from '../../features/campaign/campaign.service';
import { ReportingService } from '../../features/reporting/reporting.service';

// Exercise both actual service entry points so General Fund cannot bypass saved assets again.
describe.each(['General Fund', 'Campaign Management'])('%s downloads', (page) => {
  const assetPath = page === 'General Fund' ? '/organization/org/dashboard/info' : '/org/campaigns';
  function setup(campaigns: unknown, download: unknown = '') {
    const records = arrayFromApi(campaigns, 'campaigns');
    // Match the backend: Offering lives in dashboard data, never /campaigns.
    const assets =
      page === 'General Fund'
        ? { selected_campaign: records[0], open_campaigns: records }
        : campaigns;
    const get = vi.fn((url: string) => {
      if (url === assetPath) return of(assets);
      if (url === '/org/campaigns') return of([]);
      return of(download);
    });
    const api = { get } as unknown as ApiClientService;
    TestBed.configureTestingModule({
      providers: [{ provide: ApiClientService, useValue: api }],
    });
    const service =
      page === 'General Fund'
        ? TestBed.inject(HomePageConfigurationService)
        : new CampaignService(api, {} as ReportingService);
    return { get, service };
  }

  afterEach(() => { vi.restoreAllMocks(); TestBed.resetTestingModule(); });

  it.each(['closed', 'draft', 'open'])(
    'downloads a saved poster for a %s campaign',
    async (status) => {
      const { service, get } = setup({
        data: {
          campaigns: [
            {
              qrcode_id: 'fund',
              status,
              poster_url: 'https://assets.example/fund.pdf',
            },
          ],
        },
      });
      expect(
        await firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'fund')),
      ).toBe('https://assets.example/fund.pdf');
      expect(get.mock.calls).toEqual([[assetPath]]);
    },
  );

  it('downloads a missing poster through the appropriate fallback', async () => {
    const { service, get } = setup([{ qrcode_id: 'fund' }], {
      poster_url: 'https://assets.example/fund.pdf',
    });
    expect(
      await firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'fund')),
    ).toEqual({ poster_url: 'https://assets.example/fund.pdf' });
    expect(get).toHaveBeenLastCalledWith('/organization/org/download/campaign_poster/fund');
  });

  it.each(['', null, { data: { poster_url: '' } }])(
    'explains a missing poster',
    async (response) => {
      const { service } = setup([{ qrcode_id: 'fund' }], response);
      await expect(
        firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'fund')),
      ).rejects.toThrow('does not have a generated download file');
    },
  );

  it('rejects a campaign outside the selected account', async () => {
    const { service, get } = setup([
      {
        qrcode_id: 'another-fund',
        poster_url: 'https://assets.example/other.pdf',
      },
    ]);
    await expect(
      firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'fund')),
    ).rejects.toThrow('no longer available in the selected account');
    expect(get).toHaveBeenCalledTimes(1);
  });

  it('does not bypass a failed account lookup', async () => {
    const { service, get } = setup([]);
    get.mockReturnValue(throwError(() => new Error('Unauthorized')));
    await expect(
      firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'fund')),
    ).rejects.toThrow('Unauthorized');
    expect(get).toHaveBeenCalledTimes(1);
  });

  it('uses the saved QR image', async () => {
    const { service } = setup([{ qrcode_id: 'fund', url: 'https://assets.example/qr.png' }]);
    expect(
      await firstValueFrom(service.getOrganizationDownload('org', 'campaign_qrcode', 'fund')),
    ).toBe('https://assets.example/qr.png');
  });

  it('preserves HTML and contact download endpoints', async () => {
    const { service, get } = setup([], '<iframe></iframe>');
    expect(
      await firstValueFrom(service.getOrganizationDownload('org', 'donate_page', 'fund')),
    ).toBe('<iframe></iframe>');
    expect(get.mock.calls).toEqual([['/organization/org/download/donate_page/fund']]);
  });
});

describe('General Fund Offering response', () => {
  afterEach(() => TestBed.resetTestingModule());

  it.each(['selected', 'open', 'wrapped'])(
    'resolves the Offering from %s dashboard data without querying Campaigns',
    async (shape) => {
      const offering = {
        qrcode_id: 'offering-id',
        poster_url: 'https://assets.example/offering.pdf',
        qrcode_url: 'https://assets.example/offering.png',
      };
      const dashboard =
        shape === 'open'
          ? { selected_campaign: { qrcode_id: 'other' }, open_campaigns: [offering] }
          : { selected_campaign: offering, open_campaigns: [] };
      const get = vi.fn((url: string) => {
        if (url === '/organization/org/dashboard/info')
          return of(shape === 'wrapped' ? { data: dashboard } : dashboard);
        throw new Error(
          'General Fund must not query the regular campaign list or legacy endpoint when assets exist',
        );
      });
      TestBed.configureTestingModule({
        providers: [{ provide: ApiClientService, useValue: { get } }],
      });
      const service = TestBed.inject(HomePageConfigurationService);
      expect(
        await firstValueFrom(
          service.getOrganizationDownload('org', 'campaign_poster', 'offering-id'),
        ),
      ).toBe(offering.poster_url);
      expect(
        await firstValueFrom(
          service.getOrganizationDownload('org', 'campaign_qrcode', 'offering-id'),
        ),
      ).toBe(offering.qrcode_url);
      expect(get).toHaveBeenCalledTimes(2);
    },
  );
});
