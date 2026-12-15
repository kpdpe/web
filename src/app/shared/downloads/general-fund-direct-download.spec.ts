import { firstValueFrom, of, throwError } from 'rxjs';
import { getCampaignDownload } from './campaign-download-api';
import { ApiClientService } from '../../core/api/api-client.service';

describe('General Fund backend poster recovery', () => {
  it('recovers a missing dashboard URL through the backend download endpoint', async () => {
    const api = { get: vi.fn()
      .mockReturnValueOnce(of({ selected_campaign: { qrcode_id: 'fund', poster_url: '' } }))
      .mockReturnValueOnce(of({ data: { poster_url: 'https://assets.example/recovered.pdf' } })) };
    const result = await firstValueFrom(getCampaignDownload(api as unknown as ApiClientService,
      'org', 'campaign_poster', 'fund', 'organization-dashboard'));
    expect(result).toEqual({ data: { poster_url: 'https://assets.example/recovered.pdf' } });
    expect(api.get.mock.calls).toEqual([
      ['/organization/org/dashboard/info'],
      ['/organization/org/download/campaign_poster/fund'],
    ]);
  });

  it('reports a backend recovery failure without claiming a download started', async () => {
    const api = { get: vi.fn()
      .mockReturnValueOnce(of({ selected_campaign: { qrcode_id: 'fund', poster_url: '' } }))
      .mockReturnValueOnce(throwError(() => new Error('Poster generation failed'))) };
    await expect(firstValueFrom(getCampaignDownload(api as unknown as ApiClientService,
      'org', 'campaign_poster', 'fund', 'organization-dashboard'))).rejects.toThrow('Poster generation failed');
  });
});
