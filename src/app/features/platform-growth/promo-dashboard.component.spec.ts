vi.mock(
  '@syncfusion/ej2-angular-charts',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { PromoDashboardComponent } from './promo-dashboard.component';
import { PromoDashboardService } from './promo-dashboard.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { PromoSnapshot, PromoTransaction } from './promo-dashboard.model';
const empty: PromoSnapshot = {
  transactions: [],
  benefits: [],
  promo_codes: [
    {
      id: 'unused',
      code: 'WELCOME',
      status: 'active',
      discount_target: 'platform_fee',
      percent_discount: 50,
    },
  ],
  as_of: '2026-10-12T12:00:00Z',
  time_zone: 'America/Los_Angeles',
  next_cursor: '',
  lookback_days: 0,
};
const row: PromoTransaction = {
  id: 'tx',
  organization_id: 'org',
  organization: 'Organization',
  date: '2026-10-10T12:00:00Z',
  channel: 'Donate',
  status: 'success',
  currency: 'USD',
  original_fee: 10,
  discount_amount: 5,
  final_fee: 5,
  evidence: 'recorded',
  promo_id: 'unused',
  promo_code: 'WELCOME',
  benefit_start: null,
  benefit_end: null,
  record_kind: 'platform_fee',
};
function setup(snapshot: PromoSnapshot = empty) {
  const api = { post: vi.fn() };
  TestBed.configureTestingModule({
    imports: [PromoDashboardComponent],
    providers: [
      { provide: PromoDashboardService, useValue: { load: () => of(snapshot) } },
      { provide: ApiClientService, useValue: api },
      { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'actor' }) } },
    ],
  });
  TestBed.overrideComponent(PromoDashboardComponent, { set: { template: '', imports: [] } });
  const fixture = TestBed.createComponent(PromoDashboardComponent);
  fixture.detectChanges();
  return { component: fixture.componentInstance, api };
}
describe('Promotions dashboard reference layout behavior', () => {
  it('keeps unused active codes and truthful empty metrics', () => {
    const { component: c } = setup();
    expect(c.activeCodes()).toBe(1);
    expect(c.successful()).toHaveLength(0);
    expect(c.money(c.totalDiscounts())).toBe('—');
  });
  it('aggregates recorded amounts by month and type', () => {
    const { component: c } = setup({ ...empty, transactions: [row] });
    expect(c.totalDiscounts()).toBe(5);
    expect(c.monthDiscounts()).toBe(5);
    expect(c.breakdown()[0].label).toBe('Platform fee discount');
    expect(c.trend()[0].label).toBe('2026-10');
  });
  it('drills from codes and organizations into redemption filters', () => {
    const { component: c } = setup({ ...empty, transactions: [row] });
    c.drillCode('unused');
    expect(c.activeTab()).toBe('Redemptions');
    expect(c.rows()).toHaveLength(1);
    c.drillOrganization('different');
    expect(c.rows()).toHaveLength(0);
  });
  it('rejects incomplete create forms without sending a request', async () => {
    const { component: c, api } = setup();
    await c.createPromo();
    expect(api.post).not.toHaveBeenCalled();
    expect(c.createError()).toContain('required');
  });
  it('does not invent known-currency totals for unknown historical amounts', () => {
    const { component: c } = setup({ ...empty, transactions: [{ ...row, currency: 'UNKNOWN' }] });
    expect(c.totalDiscounts()).toBeNull();
    expect(c.missingAmounts()).toBe(1);
  });
});


it('uses the organization day for unzoned UTC redemption timestamps', () => {
  const { component } = setup({ ...empty, transactions: [{ ...row, date: '2026-11-01T07:30:00' }] });
  expect(component.monthKey('2026-11-01T07:30:00')).toBe(component.monthKey('2026-11-01T07:30:00Z'));
});

