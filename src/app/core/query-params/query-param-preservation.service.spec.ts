import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { QueryParamPreservationService } from './query-param-preservation.service';

@Component({ template: '' })
class TestPage {}

describe('QueryParamPreservationService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'home', component: TestPage }])],
    });
  });

  it('preserves public promo, referral, organization, QR, team, pricing, and white-label parameters', async () => {
    const router = TestBed.inject(Router);
    const service = TestBed.inject(QueryParamPreservationService);

    await router.navigateByUrl('/home?promocode=ABC&promoCode=DEF&referral=Partner&referralCode=Code&qrcode_id=qr1&teamid=t1&teamId=t2&organizationid=o1&organizationId=o2&subscription=grow&plan=Grow&billing_frequency=monthly&billingCycle=monthly&whitelabel=true&utm_source=mail&ignored=value#section');

    expect(service.queryParams()).toEqual({
      promocode: 'ABC',
      promoCode: 'DEF',
      referral: 'Partner',
      referralCode: 'Code',
      qrcode_id: 'qr1',
      teamid: 't1',
      teamId: 't2',
      organizationid: 'o1',
      organizationId: 'o2',
      subscription: 'grow',
      plan: 'Grow',
      billing_frequency: 'monthly',
      billingCycle: 'monthly',
      whitelabel: 'true',
      utm_source: 'mail',
    });
    expect(service.fragment()).toBe('section');
  });

  it('merges preserved parameters with explicit target parameters', () => {
    const service = TestBed.inject(QueryParamPreservationService);

    service.queryParams.set({ referralCode: 'PartnerX' });

    expect(service.merge({ accountType: 'organization' })).toEqual({
      referralCode: 'PartnerX',
      accountType: 'organization',
    });
  });

  it('retains source signup invitation and giving continuation parameters without credentials', async () => {
    const router = TestBed.inject(Router);
    const service = TestBed.inject(QueryParamPreservationService);
    await router.navigate(['/home'], { queryParams: {
      returnUrl: '/individual/pledgedonation/campaign-1?iswhitelabel=true',
      ownerId: 'organization-1', campaignId: 'campaign-1', iswhitelabel: 'true',
      communityid: 'community-1', emailid: 'email-1', actionid: 'action-1',
      REFPROG: 'referral-1', password: 'must-not-be-preserved', token: 'must-not-be-preserved',
    } });
    expect(service.queryParams()).toEqual({
      returnUrl: '/individual/pledgedonation/campaign-1?iswhitelabel=true',
      ownerId: 'organization-1', campaignId: 'campaign-1', iswhitelabel: 'true',
      communityid: 'community-1', emailid: 'email-1', actionid: 'action-1', REFPROG: 'referral-1',
    });
  });

  it('returns the first available value from a parameter alias list', () => {
    const service = TestBed.inject(QueryParamPreservationService);

    service.queryParams.set({ referralCode: 'PartnerX', promocode: 'ABC123' });

    expect(service.getFirst(['referral_code', 'referralCode', 'referral'])).toBe('PartnerX');
    expect(service.getFirst(['promo_code', 'promoCode', 'promocode'])).toBe('ABC123');
  });
});
