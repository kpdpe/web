import { of } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { DonationPolicyTransport } from './donation-policy-transport.service';
import { DonationPolicyReviewComponent } from './donation-policy-review.component';
import { preparePolicyDraft } from './donation-policy-review.model';
const draft = () => preparePolicyDraft({ organizationId: 'org', campaignId: 'campaign', defaultFrequency: 'onetime', recurringFrequencies: ['onetime'],
  allowCustomDonation: true, minimumDonationAmount: 5, predefinedAmounts: [10, 25, 50].map(amount => ({ amount, description: '' })) }, 'AA', '', 20);
const response = () => ({ code: 'review', result: { organization: 'org', campaign: 'campaign', expected_revision: 4,
  settings_fingerprint: 'a'.repeat(64), settings: { OrganizationID: 'org', IntakeSettingsID: 'campaign', Runway: 'dev', Optimization: true,
    AllowCurrencies: ['USD'], DefaultFrequency: 'onetime', RecurringFrequencies: ['onetime'], AllowCustomDonation: true, MinimumDonationAmount: 5,
    PredefinedAmounts: [10, 25, 50].map(amount => ({ amount, frequency: 'onetime', description: '' })) } } });
describe('owner policy transport', () => {
  let requests: any[]; let reply: any; let account: any; let service: DonationPolicyTransport;
  const config = appEnvironment as any;
  beforeEach(() => {
    config.donationPolicyAdministration = { enabled: true, path: '/policy/admin' };
    requests = []; reply = response(); account = { accountType: 'organization', accountId: 'org' };
    service = new DonationPolicyTransport({ post: (path: string, body: any) => { requests.push({ path, body }); return of(reply); } } as any,
      { session: () => account, isAuthenticated: () => true } as any);
  });
  afterEach(() => { config.donationPolicyAdministration = { enabled: false, path: '' }; });
  it('blocks disabled, staff and individual requests', async () => {
    config.donationPolicyAdministration.enabled = false;
    await expect(service.review(draft())).rejects.toThrow();
    config.donationPolicyAdministration.enabled = true;
    for (const accountType of ['staff', 'individual']) {
      account = { accountType, accountId: 'org' }; await expect(service.review(draft())).rejects.toThrow();
    }
    expect(requests).toEqual([]);
  });
  it('reviews fresh settings without publishing', async () => {
    const reviewed = await service.review(draft());
    expect(requests).toHaveLength(1); expect(requests[0].body.operation).toBe('review');
    expect(reviewed.command['policy']).toMatchObject({ SettingsFingerprint: 'a'.repeat(64), Runway: 'dev', Mode: 'AA' });
    expect(reviewed.command['expected_revision']).toBe(4); expect(requests[0].body).not.toHaveProperty('enabled');
  });
  it('rejects stale editor amounts, foreign settings and old response shapes', async () => {
    reply.result.settings.PredefinedAmounts[0].amount = 15; await expect(service.review(draft())).rejects.toThrow();
    reply = response(); reply.result.settings.OrganizationID = 'other'; await expect(service.review(draft())).rejects.toThrow();
    reply = { status: 'success' }; await expect(service.review(draft())).rejects.toThrow();
  });
  it('publishes explicitly and reuses retry identity without toggling controls', async () => {
    const reviewed = await service.review(draft()); reply = { code: 'applied', result: { Revision: 5, ServingAuthorized: false } };
    await service.publish(reviewed); await service.publish(reviewed);
    expect(requests[1].body).toEqual(requests[2].body); expect(requests[1].body.operation).toBe('publish');
    expect(requests[1].body).not.toHaveProperty('enabled');
  });
  it('discards stale asynchronous review when draft changes', async () => {
    let resolve!: (value: any) => void;
    const component = new DonationPolicyReviewComponent({ available: () => true, review: () => new Promise(value => resolve = value) } as any);
    component.organizationId = 'org'; component.campaignId = 'campaign'; component.draft = draft();
    const pending = component.reviewServer(); component.clear(); resolve({ command: {}, organization: 'org', campaign: 'campaign' }); await pending;
    expect(component.reviewed).toBeNull(); expect(component.status).toBe('');
  });
});
