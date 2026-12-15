import { of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ApiClientService } from '../../core/api/api-client.service';
import { CampaignEditorContext } from '../../core/auth/campaign-editor-context';
import { CampaignSupportApiClient } from '../../features/operations/campaign-support-api-client';
import { CampaignSupportContext } from '../../features/operations/campaign-support.model';
import { getCampaignIntakeSettings } from './campaign-admin-api';

describe('administrative donation settings reads', () => {
  it('uses the authenticated read method rather than the public projection', () => {
    const post = vi.fn((url: string, body: object) => of({ interval_configurations: [] }));
    getCampaignIntakeSettings({ post } as unknown as ApiClientService, 'target').subscribe();
    expect(post).toHaveBeenCalledWith('/campaign/target/intakesettings', { include_disabled_intervals: true });
  });
  it('keeps platform support reads within its existing target-bound GET gateway', () => {
    const post = vi.fn((url: string, body: object) => of({ interval_configurations: [] }));
    const scope = new CampaignEditorContext({
      operator_id: 'actor', runway: 'dev',
      organization: { organization_id: 'org', name: 'Organization', status_state: 'active', currency: 'USD', time_zone: 'America/Los_Angeles' },
      record: { record_id: 'target', record_type: 'campaign', organization_id: 'org', name: 'Campaign', status_state: 'running', total_raised: 0, donation_count: 0, public_url: '', poster_url: '', qrcode_url: '' },
    } as CampaignSupportContext);
    const api = new CampaignSupportApiClient({ post } as unknown as HttpClient, scope);
    getCampaignIntakeSettings(api, 'target').subscribe();
    const sent = post.mock.calls[0][1] as Record<string, unknown>;
    expect(sent).toMatchObject({ method: 'GET', path: '/campaign/target/intakesettings', organization_id: 'org', record_id: 'target' });
    expect(sent['mutation_id']).toBeUndefined();
    expect(sent['operator_id']).toBeUndefined();
    scope.close();
  });
});
