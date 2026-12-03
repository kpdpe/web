import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MyAccountService } from './my-account.service';
import { AuthSession } from '../../core/auth/auth-session.service';

describe('MyAccount billing API contract', () => {
  let service: MyAccountService;
  let http: HttpTestingController;
  const session = {
    accountId: 'staff-actor',
    accountType: 'staff',
    organizationId: 'owner-org',
  } as AuthSession;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MyAccountService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('gets authoritative prices from the existing organization subscription endpoint', () => {
    service.getSubscription(session).subscribe();
    const request = http.expectOne((r) => r.url.endsWith('/organization/owner-org/subscription'));
    expect(request.request.method).toBe('GET');
    request.flush({
      available_subscriptions: { grow: { Name: 'Grow', prices: { monthly: 143.27 } } },
    });
  });

  it('PUTs organization account_id and source subscription fields, without a client price', () => {
    const info = {
      create_date: '2026-01-01T00:00:00Z',
      subscription: 'grow' as const,
      billing_cycle: 'annually' as const,
      billing_id: 'billing',
    };
    service.updateSubscriptionPlan(session, info, 'SAVE').subscribe();
    const request = http.expectOne((r) => r.url.endsWith('/organization/owner-org/subscription'));
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      account_id: 'owner-org',
      subscription_info: info,
      promo_code: 'SAVE',
    });
    request.flush({});
  });

  it('POSTs source promo_code and price_amount to the organization quote endpoint', () => {
    service.checkSubscriptionPromoCode(session, 'SAVE', 1517.32).subscribe();
    const request = http.expectOne((r) =>
      r.url.endsWith('/organization/owner-org/promocodes/discount'),
    );
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ promo_code: 'SAVE', price_amount: 1517.32 });
    request.flush({ discount_amount: 17.32, promo_description: 'Offer' });
  });
});
