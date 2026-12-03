import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { IndividualService } from './individual.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { ReportingService } from '../reporting/reporting.service';

describe('Individual mutation failures', () => {
  const session = { accountId: 'test-individual' } as AuthSession;

  it('does not turn HTTP 200 business failures into successful cancellations or saves', async () => {
    const api = {
      delete: vi.fn(() => of({ success: false })),
      put: vi.fn(() => of({ status: 'failed' })),
    };
    const service = new IndividualService(
      api as unknown as ApiClientService,
      {} as MyAccountService,
      {} as ReportingService,
    );
    await expect(firstValueFrom(service.deleteRecurringDonation(session, 'schedule'))).rejects.toThrow();
    await expect(firstValueFrom(service.deletePledge(session, 'pledge'))).rejects.toThrow();
    await expect(firstValueFrom(service.deleteSponsorship(session, 'campaign'))).rejects.toThrow();
    await expect(firstValueFrom(service.saveSponsorship(session, 'sponsor', { campaign_id: 'campaign' }))).rejects.toThrow();
    expect(api.put).toHaveBeenCalledWith(
      'individual/test-individual/campaigns/sponsored/sponsor',
      {
        individual_id: 'test-individual', campaign_id: 'sponsor',
        campaign: { campaign_id: 'campaign', individual_id: 'test-individual' },
      },
    );
  });
});
