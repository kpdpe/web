import { computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { BillingComponent } from './billing.component';
import { MyAccountService } from './my-account.service';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_, n) => (n === 'then' ? undefined : class {}) }),
);

function account(organizationId = 'org', accountType = 'organization'): AuthSession {
  return { accountId: 'actor', organizationId, accountType, token: 'token' } as AuthSession;
}

function response(currentPlan = 'start', cycle = 'monthly', billingId = '') {
  return {
    current_subscription_info: {
      subscription: currentPlan,
      billing_cycle: cycle,
      create_date: '2026-01-01T00:00:00Z',
      billing_id: billingId,
      subscription_status: 'active',
    },
    available_subscriptions: {
      start: { Name: 'Start', prices: { monthly: 0, annually: 0 }, contact_allowance: 500 },
      grow: {
        Name: 'Grow',
        prices: { monthly: 143.27, annually: 1517.32 },
        contact_allowance: 5000,
      },
      impact: {
        Name: 'Impact',
        prices: { monthly: 349.21, annually: 3701.67 },
        contact_allowance: 50000,
      },
    },
  };
}

describe('Billing plan upgrades', () => {
  const session = signal<AuthSession | null>(null);
  const api = {
    getSubscription: vi.fn(),
    updateSubscriptionPlan: vi.fn(),
    checkSubscriptionPromoCode: vi.fn(),
  };
  let page: BillingComponent;

  function createPage() {
    page = TestBed.runInInjectionContext(() => new BillingComponent());
    TestBed.tick();
    return page;
  }

  beforeEach(() => {
    vi.resetAllMocks();
    session.set(account());
    api.getSubscription.mockReturnValue(of(response()));
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: { session, isAuthenticated: computed(() => !!session()?.token) },
        },
        { provide: MyAccountService, useValue: api },
      ],
    });
  });

  it('reads authoritative response prices without substituting source constants', () => {
    createPage();
    expect(page.price('grow')).toBe(143.27);
    page.switchCycle('annually');
    expect(page.price('grow')).toBe(1517.32);
    expect(page.price('start')).toBe(0);
    expect(page.allowance('grow', 'contact_allowance')).toBe('5,000');
  });

  it.each([null, undefined, -1, Number.NaN, Number.POSITIVE_INFINITY, '99'])(
    'disables malformed or missing target price %s',
    (value) => {
      const data = response();
      (data.available_subscriptions.grow.prices as Record<string, unknown>)['monthly'] = value;
      api.getSubscription.mockReturnValue(of(data));
      createPage();
      expect(page.price('grow')).toBeNull();
      expect(page.unavailableReason('grow')).toBe('Price missing; refresh billing status');
      page.requestPlanChange('grow');
      expect(page.confirmation()).toBeNull();
      expect(api.updateSubscriptionPlan).not.toHaveBeenCalled();
    },
  );

  it('does not treat a missing current plan price or response as a free plan', () => {
    api.getSubscription.mockReturnValue(of(response('legacy')));
    createPage();
    expect(page.unavailableReason('grow')).toBe('Price missing; refresh billing status');
    page.subscription.set(null);
    expect(page.unavailableReason('grow')).toBe('Refresh billing status to load your subscription');
  });

  it('keeps Start bound to Start and requires confirmation before upgrading to Grow', () => {
    createPage();
    page.requestPlanChange('start');
    expect(page.confirmation()).toBeNull();
    page.requestPlanChange('grow');
    expect(page.confirmation()?.plan).toBe('grow');
    expect(page.confirmation()?.price).toBe(143.27);
    expect(api.updateSubscriptionPlan).not.toHaveBeenCalled();
    page.cancelPlanChange();
    expect(page.confirmation()).toBeNull();
  });

  it('blocks same-plan changes across cycles and lower-price plans', () => {
    api.getSubscription.mockReturnValue(of(response('grow')));
    createPage();
    page.switchCycle('annually');
    expect(page.unavailableReason('grow')).toBe('Current plan');
    expect(page.unavailableReason('start')).toBe('This selection is not a higher-priced upgrade');
    expect(page.unavailableReason('impact')).toBe('');
  });

  it('uses normalized current price rather than hardcoded plan ranking', () => {
    const data = response('grow');
    data.available_subscriptions.impact.prices.annually = 1500;
    api.getSubscription.mockReturnValue(of(data));
    createPage();
    page.switchCycle('annually');
    expect(page.unavailableReason('impact')).toBe('This selection is not a higher-priced upgrade');
  });

  it('blocks paid annual-to-monthly changes', () => {
    api.getSubscription.mockReturnValue(of(response('grow', 'annually', 'billing-id')));
    createPage();
    expect(page.cycle()).toBe('annually');
    page.switchCycle('monthly');
    expect(page.unavailableReason('impact')).toContain('cannot switch');
  });

  it('sends the source fields once, then refreshes GET instead of inventing subscription state', () => {
    const pending = new Subject<Record<string, unknown>>();
    api.updateSubscriptionPlan.mockReturnValue(pending);
    createPage();
    page.requestPlanChange('grow');
    page.confirmPlanChange();
    page.confirmPlanChange();
    expect(api.updateSubscriptionPlan).toHaveBeenCalledTimes(1);
    expect(api.updateSubscriptionPlan).toHaveBeenCalledWith(
      session(),
      {
        create_date: '2026-01-01T00:00:00Z',
        subscription: 'grow',
        billing_cycle: 'monthly',
        billing_id: '',
      },
      '',
    );
    expect(page.saving()).toBe(true);
    api.getSubscription.mockReturnValue(of(response('grow')));
    pending.next({});
    pending.complete();
    TestBed.tick();
    expect(api.getSubscription).toHaveBeenCalledTimes(2);
    expect(page.current()?.['subscription']).toBe('grow');
    expect(page.confirmation()).toBeNull();
  });

  it('requires a billing-status refresh after an uncertain update error', () => {
    api.updateSubscriptionPlan.mockReturnValue(throwError(() => new Error('Network error')));
    createPage();
    page.requestPlanChange('grow');
    page.confirmPlanChange();
    expect(page.refreshRequired()).toBe(true);
    expect(page.message()).toContain('a charge may already have been processed');
    page.requestPlanChange('grow');
    expect(page.confirmation()).toBeNull();
    expect(api.updateSubscriptionPlan).toHaveBeenCalledTimes(1);
  });

  it('does not submit after the session changes, even before effect cleanup', () => {
    createPage();
    page.requestPlanChange('grow');
    session.set(account('other', 'staff'));
    page.confirmPlanChange();
    expect(api.updateSubscriptionPlan).not.toHaveBeenCalled();
    expect(page.confirmation()).toBeNull();
  });

  it('cancels old organization reads and ignores stale responses', () => {
    const old = new Subject<Record<string, unknown>>();
    api.getSubscription.mockReturnValueOnce(old).mockReturnValue(of(response('impact')));
    createPage();
    session.set(account('other', 'staff'));
    TestBed.tick();
    expect(old.observed).toBe(false);
    old.next(response('grow'));
    expect(page.current()?.['subscription']).toBe('impact');
  });

  it('cancels an in-flight update on logout and clears subscription data', () => {
    const pending = new Subject<Record<string, unknown>>();
    api.updateSubscriptionPlan.mockReturnValue(pending);
    createPage();
    page.requestPlanChange('grow');
    page.confirmPlanChange();
    session.set(null);
    TestBed.tick();
    expect(pending.observed).toBe(false);
    expect(page.subscription()).toBeNull();
    expect(page.saving()).toBe(false);
  });

  it.each([null, account('', 'staff'), account('org', 'individual')])(
    'does not fetch for missing or invalid organization scope',
    (invalidSession) => {
      session.set(invalidSession);
      createPage();
      expect(api.getSubscription).not.toHaveBeenCalled();
    },
  );

  it('cancels requests on destruction', () => {
    const pending = new Subject<Record<string, unknown>>();
    api.getSubscription.mockReturnValue(pending);
    createPage();
    TestBed.resetTestingModule();
    expect(pending.observed).toBe(false);
  });

  it('forbids individual component reuse and invalidates an organization confirmation', () => {
    createPage();
    page.requestPlanChange('grow');
    const individual = account('org', 'individual');
    session.set(individual);
    page.confirmPlanChange();
    (page as unknown as { loadSubscription(value: AuthSession): void }).loadSubscription(
      individual,
    );
    expect(api.updateSubscriptionPlan).not.toHaveBeenCalled();
    expect(api.getSubscription).toHaveBeenCalledTimes(1);
    TestBed.tick();
    expect(page.subscription()).toBeNull();
    expect(page.message()).toContain('organization account');
  });

  it('shows recoverable loading errors without allowing plan changes', () => {
    api.getSubscription.mockReturnValue(throwError(() => new Error('Offline')));
    createPage();
    expect(page.loading()).toBe(false);
    expect(page.error()).toBe(true);
    page.requestPlanChange('grow');
    expect(page.confirmation()).toBeNull();
  });

  it('quotes only returned discounts using the selected real price and trimmed promo', () => {
    api.checkSubscriptionPromoCode.mockReturnValue(
      of({ discount_amount: 13.27, promo_description: 'Offer' }),
    );
    createPage();
    page.openPromo('grow');
    page.promoCode.setValue(' SAVE ');
    page.applyPromo();
    expect(api.checkSubscriptionPromoCode).toHaveBeenCalledWith(session(), 'SAVE', 143.27);
    expect(page.quotes()['grow']).toEqual({
      code: 'SAVE',
      price: 143.27,
      discount: 13.27,
      description: 'Offer',
    });
    expect(page.message()).toContain('not guaranteed');
    page.requestPlanChange('grow');
    expect(page.confirmation()?.quote?.code).toBe('SAVE');
  });

  it.each([null, undefined, -1, 0, 99999, '25'])(
    'rejects invalid promo discount %s',
    (discount) => {
      api.checkSubscriptionPromoCode.mockReturnValue(of({ discount_amount: discount }));
      createPage();
      page.openPromo('grow');
      page.promoCode.setValue('SAVE');
      page.applyPromo();
      expect(page.quotes()['grow']).toBeUndefined();
      expect(page.error()).toBe(true);
    },
  );

  it('does not send blank or overlong promo codes', () => {
    createPage();
    page.openPromo('grow');
    page.promoCode.setValue('   ');
    page.applyPromo();
    page.promoCode.setValue('A'.repeat(25));
    page.applyPromo();
    expect(api.checkSubscriptionPromoCode).not.toHaveBeenCalled();
  });

  it('prevents duplicate promo lookups and cancels them when cycle changes', () => {
    const pending = new Subject<Record<string, unknown>>();
    api.checkSubscriptionPromoCode.mockReturnValue(pending);
    createPage();
    page.openPromo('grow');
    page.promoCode.setValue('SAVE');
    page.applyPromo();
    page.applyPromo();
    expect(api.checkSubscriptionPromoCode).toHaveBeenCalledTimes(1);
    page.switchCycle('annually');
    expect(pending.observed).toBe(false);
    expect(page.checkingPromo()).toBe(false);
    expect(page.quotes()).toEqual({});
  });

  it('surfaces promo endpoint errors without fabricating a quote', () => {
    api.checkSubscriptionPromoCode.mockReturnValue(
      throwError(() => new Error('Unsupported mapping')),
    );
    createPage();
    page.openPromo('grow');
    page.promoCode.setValue('SAVE');
    page.applyPromo();
    expect(page.quotes()).toEqual({});
    expect(page.checkingPromo()).toBe(false);
    expect(page.error()).toBe(true);
  });
});
