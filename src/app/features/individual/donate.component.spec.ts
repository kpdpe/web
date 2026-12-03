import { SocialAttributionService } from '../../core/query-params/social-attribution.service';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { of, Subject } from 'rxjs';
import { IndividualDonateComponent } from './donate.component';
import { IndividualService } from './individual.service';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

describe('Find & Give donation action', () => {
  const session = signal({ accountId: 'donor', accountType: 'individual' });
  const campaigns = { getQRCodeURL: vi.fn() };
  const router = { navigate: vi.fn() };
  const individual = { getSupportedOrganizations: () => of([]), getDonationCampaigns: vi.fn(), getGivingCampaign: vi.fn() };
  let page: IndividualDonateComponent;
  let navigate: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    vi.resetAllMocks();
    sessionStorage.clear();
    session.set({ accountId: 'donor', accountType: 'individual' });
    TestBed.configureTestingModule({
      providers: [
        { provide: IndividualService, useValue: individual },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { queryParamMap: of(convertToParamMap({})) } },
        { provide: CampaignService, useValue: campaigns },
        { provide: AuthSessionService, useValue: { session } },
      ],
    });
    page = TestBed.runInInjectionContext(() => new IndividualDonateComponent());
    navigate = vi.fn();
    Object.assign(page, { openDonationPage: navigate });
  });
  it.each(['pledge'] as const)(
    'carries %s selection into its setup route without opening payment intake',
    (kind) => {
      page.givingKind.set(kind);
      page.selectGivingCampaign({ qrcode_id: ' chosen ', call_to_action_buttons: { pledge_future_donation: true } });
      expect(router.navigate).toHaveBeenCalledWith(['/individual/pledgedonation', 'chosen']);
      expect(campaigns.getQRCodeURL).not.toHaveBeenCalled();
      expect(navigate).not.toHaveBeenCalled();
    },
  );
  it.each([false, undefined, null, 'true'])('blocks setup when Pledge is %s', flag => {
    page.givingKind.set('pledge');
    page.selectGivingCampaign({ qrcode_id: 'arts', call_to_action_buttons: { pledge_future_donation: flag } });
    expect(router.navigate).not.toHaveBeenCalled();
    expect(page.error()).toContain('not accepting pledges');
  });
  it('verifies dashboard cards and shows only campaigns explicitly accepting pledges', async () => {
    individual.getDonationCampaigns.mockResolvedValue([
      { qrcode_id: 'arts', campaign: 'Arts for Every Child' },
      { qrcode_id: 'enabled', campaign: 'Eligible' },
      { qrcode_id: 'missing', campaign: 'Missing flag' },
    ]);
    individual.getGivingCampaign.mockImplementation(id => of({
      call_to_action_buttons: { pledge_future_donation: id === 'enabled' ? true : id === 'arts' ? false : undefined },
    }));
    page.givingKind.set('pledge');
    await page.selectOrganization({ data: { organizationId: 'org' } });
    expect(page.campaignCards().map(row => row['qrcode_id'])).toEqual(['enabled']);
    expect(page.busy()).toBe(false);
  });
  it('preserves ordinary donation cards without requiring pledge eligibility', async () => {
    individual.getDonationCampaigns.mockResolvedValue([{ qrcode_id: 'arts' }]);
    await page.selectOrganization({ data: { organizationId: 'org' } });
    expect(page.campaignCards()).toEqual([{ qrcode_id: 'arts' }]);
    expect(individual.getGivingCampaign).not.toHaveBeenCalled();
  });
  it('passes retained social attribution to the external checkout', async () => {
    const postId = '11111111-2222-4333-8444-555555555555';
    TestBed.inject(SocialAttributionService).capture(postId, 'selected');
    campaigns.getQRCodeURL.mockReturnValue(of('https://example.org/give?campaign=selected#payment'));
    await page.donate({ qrcode_id: 'selected' });
    expect(navigate).toHaveBeenCalledWith(
      'https://example.org/give?campaign=selected&payeraccountid=donor&socialpostid=' + postId + '#payment',
    );
  });
  it('keeps ordinary Find & Give in its existing donation mode', () => {
    page.ngOnInit();
    expect(page.givingKind()).toBeNull();
    expect(page.backRoute).toBe('/individualdashboard');
  });
  it('does not navigate a setup selection without a campaign', () => {
    page.givingKind.set('pledge');
    page.selectGivingCampaign({});
    expect(router.navigate).not.toHaveBeenCalled();
    expect(page.error()).toContain('missing its giving information');
  });
  it('opens the API-provided checkout with the selected campaign and signed-in payer', async () => {
    campaigns.getQRCodeURL.mockReturnValue(of('https://example.org/give?campaign=selected'));
    await page.donate({ qrcode_id: ' selected ' });
    expect(campaigns.getQRCodeURL).toHaveBeenCalledWith('selected');
    expect(navigate).toHaveBeenCalledWith(
      'https://example.org/give?campaign=selected&payeraccountid=donor',
    );
    expect(page.busy()).toBe(false);
  });
  it('explains unavailable donation links instead of silently ignoring clicks', async () => {
    await page.donate({});
    expect(page.error()).toContain('no donation link');
    expect(campaigns.getQRCodeURL).not.toHaveBeenCalled();
  });
  it('rejects unsafe checkout URLs and restores the action', async () => {
    campaigns.getQRCodeURL.mockReturnValue(of('javascript:alert(1)'));
    await page.donate({ qrcode_id: 'selected' });
    expect(navigate).not.toHaveBeenCalled();
    expect(page.error()).toContain('Unable to open');
    expect(page.busy()).toBe(false);
  });
  it('does not navigate under a changed account after a delayed response', async () => {
    const response = new Subject<string>();
    campaigns.getQRCodeURL.mockReturnValue(response);
    const pending = page.donate({ qrcode_id: 'selected' });
    session.set({ accountId: 'other', accountType: 'individual' });
    response.next('https://example.org/give');
    await pending;
    expect(navigate).not.toHaveBeenCalled();
  });
});
