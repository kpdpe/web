import { firstValueFrom, of } from 'rxjs';
import { CampaignService } from './campaign.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { ReportingService } from '../reporting/reporting.service';

describe('Saved campaign downloads', () => {
  const api = { get: vi.fn() };
  let service: CampaignService;

  beforeEach(() => {
    vi.resetAllMocks();
    service = new CampaignService(api as unknown as ApiClientService, {} as ReportingService);
  });

  it.each([
    ['campaign_poster', 'https://example.org/poster.pdf'],
    ['campaign_qrcode', 'https://example.org/qr.png'],
  ])('downloads %s for a closed campaign from its saved asset', async (type, expected) => {
    api.get.mockReturnValue(of([{
      qrcode_id: 'closed', status: 'closed',
      poster_url: 'https://example.org/poster.pdf', url: 'https://example.org/qr.png',
    }]));
    expect(await firstValueFrom(service.getOrganizationDownload('org', type, 'closed'))).toBe(expected);
    expect(api.get).toHaveBeenCalledExactlyOnceWith('/org/campaigns');
  });

  it('never substitutes the QR image for a missing poster', async () => {
    api.get.mockReturnValueOnce(of([{ qrcode_id: 'campaign', url: 'https://example.org/qr.png' }]))
      .mockReturnValueOnce(of('https://example.org/generated.pdf'));
    expect(await firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'campaign')))
      .toBe('https://example.org/generated.pdf');
    expect(api.get).toHaveBeenLastCalledWith('/organization/org/download/campaign_poster/campaign');
  });

  it('explains when no saved or generated file exists', async () => {
    api.get.mockReturnValueOnce(of([{ qrcode_id: 'campaign' }])).mockReturnValueOnce(of(''));
    await expect(firstValueFrom(service.getOrganizationDownload('org', 'campaign_qrcode', 'campaign')))
      .rejects.toThrow('does not have a generated download file');
  });

  it('does not use assets belonging to another campaign', async () => {
    api.get.mockReturnValue(of([{ qrcode_id: 'other', poster_url: 'https://example.org/other.pdf' }]));
    await expect(firstValueFrom(service.getOrganizationDownload('org', 'campaign_poster', 'campaign')))
      .rejects.toThrow('selected account');
    expect(api.get).toHaveBeenCalledTimes(1);
  });

  it('preserves HTML and contact download endpoints', async () => {
    api.get.mockReturnValue(of('<iframe></iframe>'));
    expect(await firstValueFrom(service.getOrganizationDownload('org', 'donate_page', 'campaign')))
      .toBe('<iframe></iframe>');
    expect(api.get).toHaveBeenCalledExactlyOnceWith('/organization/org/download/donate_page/campaign');
  });
});
