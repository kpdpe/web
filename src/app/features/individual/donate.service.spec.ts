import { describe, expect, it, vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { IndividualService } from './individual.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { MyAccountService } from '../my-account/my-account.service';
import { ReportingService } from '../reporting/reporting.service';

function setup() {
  const api = { get: vi.fn(), post: vi.fn() };
  const service = new IndividualService(
    api as unknown as ApiClientService,
    {} as MyAccountService,
    {} as ReportingService,
  );
  return { api, service };
}
const organization = {
  organizationName: 'Nonprofit',
  city: 'Irvine',
  state: 'CA',
  ein: '12345678',
};

describe('Find & Give source workflow', () => {
  it('uses the selected organization and its actual open campaigns', async () => {
    const { api, service } = setup();
    api.get.mockReturnValue(of({ open_campaigns: [{ qrcode_id: 'real-campaign' }] }));
    expect(
      await service.getDonationCampaigns({
        ...organization,
        ein: undefined,
        organizationId: 'selected',
      }),
    ).toEqual([{ qrcode_id: 'real-campaign' }]);
    expect(api.get).toHaveBeenCalledWith('organization/selected/dashboard/info');
    expect(api.post).not.toHaveBeenCalled();
  });
  it('pads EINs and imports missing nonprofits using the source request shape', async () => {
    const { api, service } = setup();
    api.get
      .mockReturnValueOnce(throwError(() => ({ status: 400 })))
      .mockReturnValueOnce(of({ open_campaigns: [{ qrcode_id: 'imported-campaign' }] }));
    api.post.mockReturnValue(of({ imported: true, organization_id: 'imported-org' }));
    const campaigns = await service.getDonationCampaigns(organization);
    expect(api.post).toHaveBeenCalledWith(
      'organization/ein/012345678/import',
      expect.objectContaining({
        name: 'Nonprofit',
        address: expect.objectContaining({ city: 'Irvine', state: 'CA' }),
      }),
    );
    expect(api.get).toHaveBeenLastCalledWith('organization/imported-org/dashboard/info');
    expect(campaigns).toEqual([{ qrcode_id: 'imported-campaign' }]);
  });
  it('never imports because of a timeout or authorization failure', async () => {
    const { api, service } = setup();
    api.get.mockReturnValue(throwError(() => ({ status: 504 })));
    await expect(service.getDonationCampaigns(organization)).rejects.toEqual({ status: 504 });
    expect(api.post).not.toHaveBeenCalled();
  });
  it('bounds polling when an import is still pending', async () => {
    const { api, service } = setup();
    api.get.mockReturnValue(of({ open_campaigns: [] }));
    api.post.mockReturnValue(of({ imported: false, organization_id: 'pending' }));
    expect(await service.getDonationCampaigns(organization)).toEqual([]);
    expect(api.get).toHaveBeenCalledTimes(4);
  });
});
