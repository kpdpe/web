import { SocialAttributionService } from '../../core/query-params/social-attribution.service';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { GivingSetupForm } from './giving-setup.form';
import { IndividualService } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

function setup(recurring = false, edit = false, organizationId = 'organization', query: Record<string, string> = {}) {
  const campaign = {
    call_to_action_buttons: { pledge_future_donation: true },
    qrcode_id: 'real-campaign',
    campaign: 'General Fund',
    owner_id: 'organization',
    owner_name: 'Nonprofit',
  };
  const service = {
    searchOrganizations: vi.fn(() =>
      of([
        {
          organizationId: '',
          ein: '012345678',
          organizationName: 'New Nonprofit',
          city: '',
          state: '',
        },
      ]),
    ),
    getSupportedOrganizations: vi.fn(() =>
      of([{ organizationId: 'organization', organizationName: 'Nonprofit', city: '', state: '' }]),
    ),
    getDonationCampaigns: vi.fn(async () => [campaign]),
    getGivingFees: vi.fn(() =>
      of({
        charge_card_fee: { per_transaction_percent: 2.9, per_transaction_amount: 0.3 },
        transaction_type_fee: { per_transaction_markup_percent: 1 },
      }),
    ),
    getGivingCampaign: vi.fn((_id: string) => of(campaign)),
    getOrganizationDashboardInfo: vi.fn(() => of({ open_campaigns: [campaign] })),
    getWallet: vi.fn(() =>
      of({
        charge_cards: [{ card_id: 'card', status_state: 'ready', brand: 'Visa', last4: '4242' }],
      }),
    ),
    getPledgePayment: vi.fn(() =>
      of({ pledge_amount: 80, due_date: '2026-12-01', payment_source_id: 'card' }),
    ),
    getRecurringPayment: vi.fn(() =>
      of({ amount: 90, start_date: '2026-12-01', frequency: 'weekly', payment_source_id: 'card' }),
    ),
    recordGivingEmailAction: vi.fn(() => of({})),
    savePledgePayment: vi.fn(() => of({} as Record<string, unknown> | null)),
    saveRecurringPayment: vi.fn(() => of({} as Record<string, unknown> | null)),
  };
  const router = { navigate: vi.fn() };
  TestBed.configureTestingModule({
    providers: [
      { provide: IndividualService, useValue: service },
      { provide: Router, useValue: router },
      {
        provide: AuthSessionService,
        useValue: { session: () => ({ accountId: 'donor', accountType: 'individual' }) },
      },
      {
        provide: ActivatedRoute,
        useValue: {
          snapshot: {
            queryParamMap: convertToParamMap({ organizationid: organizationId, ...query }),
            routeConfig: {
              path: recurring
                ? 'individual/recuringsetup/:campaignId'
                : 'individual/pledgedonation/:campaignId',
            },
            paramMap: convertToParamMap(
              edit ? { campaignId: 'real-campaign', schedulePaymentId: 'saved' } : {},
            ),
          },
        },
      },
    ],
  });
  const form = TestBed.runInInjectionContext(() => new GivingSetupForm());
  form.ngOnInit();
  return { form, service, router };
}
function fill(form: GivingSetupForm) {
  form.form.patchValue({
    campaign: 'real-campaign',
    amount: 50,
    date: new Date(2026, 11, 1),
    paymentSource: 'card',
  });
}
describe('Donation setup actions', () => {
  beforeEach(() => sessionStorage.clear());
  it.each([false, true])('includes attribution in new giving requests (recurring=%s)', (recurring) => {
    const { form, service } = setup(recurring);
    const postId = '11111111-2222-4333-8444-555555555555';
    TestBed.inject(SocialAttributionService).capture(postId, 'real-campaign');
    fill(form);
    form.save();
    const save = recurring ? service.saveRecurringPayment : service.savePledgePayment;
    expect(save).toHaveBeenCalledWith(expect.anything(), null,
      expect.objectContaining({
        [recurring ? 'schedule_payment' : 'donor_pledge']: expect.objectContaining({ social_post_id: postId }),
      }));
  });

  it('does not add new attribution when editing an existing donation', () => {
    const { form, service } = setup(true, true);
    TestBed.inject(SocialAttributionService).capture('11111111-2222-4333-8444-555555555555');
    fill(form);
    form.save();
    expect(service.saveRecurringPayment).toHaveBeenCalledWith(expect.anything(), 'saved',
      expect.objectContaining({ schedule_payment: expect.not.objectContaining({ social_post_id: expect.anything() }) }));
  });
  it('preserves email attribution without blocking a donation on tracking failure', () => {
    const { form, service, router } = setup(false, false, 'organization', { emailid: 'email', actionid: 'action' });
    service.recordGivingEmailAction.mockReturnValue(
      throwError(() => new Error('Tracking unavailable')),
    );
    fill(form);
    form.save();
    expect(service.recordGivingEmailAction).toHaveBeenCalledWith(
      expect.objectContaining({ accountId: 'donor' }),
      'email',
      'action',
      'real-campaign',
      'pledge',
      50,
    );
    expect(service.savePledgePayment).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalled();
  });
  it('does not replace a newer campaign with a late response', () => {
    const { form, service } = setup();
    const older = new Subject<any>();
    const newer = new Subject<any>();
    service.getGivingCampaign
      .mockReturnValueOnce(older as never)
      .mockReturnValueOnce(newer as never);
    form.selectCampaign('older');
    form.selectCampaign('newer');
    newer.next({ campaign: 'Newer', owner_id: 'organization', call_to_action_buttons: { pledge_future_donation: true } });
    older.next({ campaign: 'Older', owner_id: 'organization', call_to_action_buttons: { pledge_future_donation: true } });
    expect(form.campaignDetails()?.['campaign']).toBe('Newer');
    expect(form.detailsReady()).toBe(true);
  });
  it('retains the original recurring start date even if a form value changes', () => {
    const { form, service } = setup(true, true);
    form.form.controls.date.setValue(new Date(2030, 0, 1));
    form.save();
    expect(service.saveRecurringPayment).toHaveBeenCalledWith(
      expect.anything(),
      'saved',
      expect.objectContaining({
        schedule_payment: expect.objectContaining({ start_date: '2026-12-1' }),
      }),
    );
  });
  it('rejects recurring end dates beyond the campaign end date', () => {
    const { form, service } = setup(true);
    fill(form);
    form.form.controls.endDate.setValue(new Date(2027, 0, 1));
    service.getGivingCampaign.mockReturnValue(
      of({ owner_id: 'organization', end_date: '12/31/2026' }) as never,
    );
    form.save();
    expect(service.saveRecurringPayment).not.toHaveBeenCalled();
    expect(form.error()).toContain('campaign dates');
  });
  it('rejects invalid optional end dates', () => {
    const { form, service } = setup(true);
    fill(form);
    form.form.controls.endDate.setValue(new Date('invalid'));
    form.save();
    expect(service.saveRecurringPayment).not.toHaveBeenCalled();
    expect(form.error()).toContain('valid end date');
  });
  it('does not navigate for string or nested business failures', () => {
    const { form, service, router } = setup();
    fill(form);
    service.savePledgePayment.mockReturnValue(of({ status: 'failed' }));
    form.save();
    expect(router.navigate).not.toHaveBeenCalled();
    service.savePledgePayment.mockReturnValue(of({ data: { success: false } }));
    form.save();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(form.error()).toContain('Unable to save');
  });
  it('distinguishes a missing fee schedule from an explicit zero fee', () => {
    const { form } = setup(true, true);
    form.feeDetails.set({});
    expect(form.processingFee()).toBeNull();
    form.feeDetails.set({ charge_card_fee: { per_transaction_amount: 0 } });
    expect(form.processingFee()).toBe(0);
  });
  it('uses the source payment-method and transaction markup fee calculation', () => {
    const { form, service } = setup(true, true);
    expect(service.getGivingFees).toHaveBeenCalledWith('organization');
    form.form.controls.amount.setValue(100);
    expect(form.processingFee()).toBeCloseTo(4.2);
  });
  it('restores and updates the pledge manual payment choice', () => {
    const { form, service } = setup(false, true);
    service.getPledgePayment.mockReturnValue(
      of({
        campaign_id: 'real-campaign',
        email_link: true,
        pledge_amount: 30,
        due_date: '2026-12-01',
        payment_source_id: 'card',
      }) as never,
    );
    form.ngOnInit();
    expect(form.form.controls.emailLink.value).toBe(true);
    form.form.controls.emailLink.setValue(false);
    form.save();
    expect(service.savePledgePayment).toHaveBeenCalledWith(
      expect.anything(),
      'saved',
      expect.objectContaining({ donor_pledge: expect.objectContaining({ email_link: false }) }),
    );
  });
  it('displays unavailable wallet entries without permitting them in save', () => {
    const { form, service } = setup(false, true);
    service.getWallet.mockReturnValue(
      of({
        charge_cards: [
          { card_id: 'blocked-card', status_state: 'pending', brand: 'Visa', last4: '4242' },
        ],
      }),
    );
    form.ngOnInit();
    expect(form.walletRows()[0].ready).toBe(false);
    expect(form.paymentSources()).toEqual([]);
    form.form.controls.paymentSource.setValue('blocked-card');
    form.save();
    expect(service.savePledgePayment).not.toHaveBeenCalled();
  });
  it('restores the saved pledge campaign while details load and retains it on failure', () => {
    const { form, service } = setup(false, true);
    const details = new Subject<any>();
    service.getPledgePayment.mockReturnValue(
      of({
        campaign_id: 'saved-campaign',
        campaign: 'Saved General Fund',
        pledge_amount: 30,
        due_date: '2026-12-01',
        payment_source_id: 'card',
      }) as never,
    );
    service.getGivingCampaign.mockReturnValue(details as never);
    form.detailsReady.set(false);
    form.ngOnInit();
    expect(form.campaigns()).toEqual([{ id: 'saved-campaign', name: 'Saved General Fund' }]);
    expect(form.form.controls.campaign.value).toBe('saved-campaign');
    expect(form.detailsReady()).toBe(false);
    details.error(new Error('unavailable'));
    expect(form.form.controls.campaign.value).toBe('saved-campaign');
    expect(form.campaigns()[0].name).toBe('Saved General Fund');
    form.save();
    expect(service.savePledgePayment).not.toHaveBeenCalled();
  });
  it('searches nonprofits for a donor without previous donations and clears a stale campaign', () => {
    const { form, service } = setup(false, false, '');
    form.form.controls.campaign.setValue('old');
    form.organizationSearch.setValue(' New ');
    form.searchOrganizations();
    expect(service.searchOrganizations).toHaveBeenCalledWith('', '', 'New');
    expect(form.organizations()[0].organizationId).toBe('012345678');
    expect(form.form.controls.campaign.value).toBe('');
  });
  it('loads the source wallet display fields without exposing full card details', () => {
    const { form, service } = setup();
    service.getWallet.mockReturnValue(
      of({
        charge_cards: [
          { card_id: 'card', status_state: 'ready', brand_of_card: 'Visa', last_four: '4242' },
        ],
      }) as never,
    );
    form.ngOnInit();
    expect(form.paymentSources()[0].name).toBe('Visa •••• 4242');
  });
  it('uses the saved pledge campaign instead of a stale route campaign', () => {
    const { form, service } = setup(false, true);
    service.getPledgePayment.mockReturnValue(
      of({
        campaign_id: 'saved-campaign',
        pledge_amount: 80,
        due_date: '2026-12-01',
        payment_source_id: 'card',
      }) as never,
    );
    form.ngOnInit();
    expect(service.getGivingCampaign).toHaveBeenLastCalledWith('saved-campaign');
    expect(form.form.controls.campaign.value).toBe('saved-campaign');
    form.save();
    expect(service.savePledgePayment).toHaveBeenCalledWith(
      expect.anything(),
      'saved',
      expect.objectContaining({
        donor_pledge: expect.objectContaining({ campaign_id: 'saved-campaign' }),
      }),
    );
  });
  it('does not report a business-error response as a saved pledge', () => {
    const { form, service, router } = setup();
    fill(form);
    service.savePledgePayment.mockReturnValue(of({ success: false }));
    form.save();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(form.error()).toContain('Unable to save');
    expect(form.busy()).toBe(false);
  });
  it('does not treat a donor account as the beneficiary organization', () => {
    const { form, service } = setup(false, false, '');
    expect(service.getOrganizationDashboardInfo).not.toHaveBeenCalled();
    expect(service.getSupportedOrganizations).toHaveBeenCalled();
    expect(form.selectingOrganization()).toBe(true);
  });
  it('loads dependent campaigns when an individual selects an organization', async () => {
    const { form, service } = setup(false, false, '');
    await form.selectOrganization('organization');
    expect(service.getDonationCampaigns).toHaveBeenCalledWith(
      expect.objectContaining({ organizationId: 'organization' }),
    );
    expect(form.campaigns()).toEqual([{ id: 'real-campaign', name: 'General Fund' }]);
    expect(form.form.controls.campaign.value).toBe('');
    expect(form.busy()).toBe(false);
  });
  it('loads real campaigns and saves the selected pledge using the Web contract', () => {
    const { form, service, router } = setup();
    fill(form);
    form.save();
    expect(service.getOrganizationDashboardInfo).toHaveBeenCalledWith('organization');
    expect(form.campaigns()).toEqual([{ id: 'real-campaign', name: 'General Fund' }]);
    expect(service.savePledgePayment).toHaveBeenCalledWith(
      expect.anything(),
      null,
      expect.objectContaining({
        owner_account_id: 'donor',
        contact_id: 'donor',
        donor_pledge: expect.objectContaining({
          campaign_id: 'real-campaign',
          pledge_amount: 50,
          organization_id: 'organization',
          payment_source_id: 'card',
        }),
      }),
    );
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard/pledgedonation'], {
      state: { givingSaved: true },
    });
  });
  it('validates missing fields without submitting', () => {
    const { form, service, router } = setup();
    form.save();
    expect(service.savePledgePayment).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(form.error()).toContain('Select a campaign');
  });
  it('keeps the form and reports failed saves instead of navigating', () => {
    const { form, service, router } = setup();
    fill(form);
    service.savePledgePayment.mockReturnValue(of(null));
    form.save();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(form.error()).toContain('Unable to save');
    expect(form.form.controls.amount.value).toBe(50);
    service.savePledgePayment.mockReturnValue(throwError(() => new Error('offline')));
    form.save();
    expect(form.busy()).toBe(false);
    expect(router.navigate).not.toHaveBeenCalled();
  });
  it('cancels without saving and returns to the correct list', () => {
    const { form, service, router } = setup(true);
    form.cancel();
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard/recurringdonations']);
    expect(service.saveRecurringPayment).not.toHaveBeenCalled();
  });
  it('loads existing recurring values and updates the original schedule', () => {
    const { form, service, router } = setup(true, true);
    expect(form.form.controls.amount.value).toBe(90);
    form.save();
    expect(service.saveRecurringPayment).toHaveBeenCalledWith(
      expect.anything(),
      'saved',
      expect.objectContaining({
        account_id: 'donor',
        schedule_payment: expect.objectContaining({
          schedule_payment_id: 'saved',
          target_source_id: 'real-campaign',
          amount: 90,
          frequency: 'weekly',
          start_date: '2026-12-1',
        }),
      }),
    );
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard/recurringdonations'], {
      state: { givingSaved: true },
    });
  });
});


describe('New pledge campaign eligibility', () => {
  it.each([false, true])('filters dashboard campaigns only for pledges (recurring=%s)', (recurring) => {
    const { form, service } = setup(recurring);
    const campaigns = [true, false, undefined, 'true'].map((flag, index) => ({
      qrcode_id: String(index), campaign: 'Campaign ' + index,
      call_to_action_buttons: { pledge_future_donation: flag },
    }));
    campaigns.push({ qrcode_id: 'missing', campaign: 'Missing flag' } as any);
    service.getGivingCampaign.mockImplementation((id: string) => of(campaigns.find(c => c.qrcode_id === id)) as any);
    service.getOrganizationDashboardInfo.mockReturnValue(of({ open_campaigns: campaigns }) as any);
    form.ngOnInit();
    expect(form.campaigns().map(c => c.id)).toEqual(recurring ? ['0', '1', '2', '3', 'missing'] : ['0']);
  });

  it('filters campaigns after selecting a nonprofit', async () => {
    const { form, service } = setup(false, false, '');
    service.getDonationCampaigns.mockResolvedValue([
      { qrcode_id: 'enabled', campaign: 'Enabled', call_to_action_buttons: { pledge_future_donation: true } },
      { qrcode_id: 'disabled', campaign: 'Disabled', call_to_action_buttons: { pledge_future_donation: false } },
      { qrcode_id: 'missing', campaign: 'Missing' },
    ] as any);
    service.getGivingCampaign.mockImplementation((id: string) => of({ campaign: id === 'enabled' ? 'Enabled' : 'Disabled', call_to_action_buttons: { pledge_future_donation: id === 'enabled' } }) as any);
    await form.selectOrganization('organization');
    expect(form.campaigns()).toEqual([{ id: 'enabled', name: 'Enabled' }]);
  });
});

describe('Manual pledge regression', () => {
  it('saves an email-link pledge without a wallet', () => {
    const { form, service } = setup(); fill(form);
    form.form.patchValue({ emailLink: true, paymentSource: '' }); form.save();
    expect(service.savePledgePayment).toHaveBeenCalledWith(expect.anything(), null, expect.objectContaining({
      donor_pledge: expect.objectContaining({ email_link: true, payment_source_id: '', payment_source_type: '' })
    }));
  });
  it('requires a wallet again for automatic deduction', () => {
    const { form, service } = setup(); fill(form);
    form.form.patchValue({ emailLink: true, paymentSource: '' });
    form.form.controls.emailLink.setValue(false); form.save();
    expect(service.savePledgePayment).not.toHaveBeenCalled();
  });
  it('rechecks the pledge toggle before saving', () => {
    const { form, service } = setup(); fill(form);
    service.getGivingCampaign.mockReturnValue(of({ owner_id: 'organization', call_to_action_buttons: { pledge_future_donation: false } }) as any);
    form.save(); expect(service.savePledgePayment).not.toHaveBeenCalled();
    expect(form.error()).toContain('no longer accepting pledges');
  });
  it('uses fresh campaign details instead of stale dashboard toggles', () => {
    const { form, service } = setup();
    service.getOrganizationDashboardInfo.mockReturnValue(of({ open_campaigns: [{ qrcode_id: 'stale', call_to_action_buttons: { pledge_future_donation: true } }] }) as any);
    service.getGivingCampaign.mockReturnValue(of({ call_to_action_buttons: { pledge_future_donation: false } }) as any);
    form.ngOnInit(); expect(form.campaigns()).toEqual([]);
  });
});

