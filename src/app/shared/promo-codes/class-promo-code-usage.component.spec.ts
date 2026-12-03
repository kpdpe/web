vi.mock(
  '@syncfusion/ej2-angular-buttons',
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
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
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
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassPromoCodeUsageComponent } from './class-promo-code-usage.component';

describe('Class promo code usage source workflow', () => {
  let page: ClassPromoCodeUsageComponent;
  let http: HttpTestingController;
  let session: object | null;
  beforeEach(() => {
    session = {
      accountType: 'staff',
      accountId: 'staff-actor',
      organizationId: 'organization-owner',
    };
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthSessionService, useValue: { session: () => session } },
      ],
    });
    page = TestBed.runInInjectionContext(() => new ClassPromoCodeUsageComponent());
    http = TestBed.inject(HttpTestingController);
    page.promoCode = ' SAVE/20 ';
  });
  afterEach(() => {
    page.ngOnDestroy();
    http.verify();
  });
  const usagePath = '/organization/organization-owner/promocodes/usage/SAVE%2F20/class/signups';
  const classesPath = '/organization/organization-owner/classes';

  it('uses staff organization identity, source response fields and inclusive creation-date filters', () => {
    page.ngOnChanges();
    const usage = http.expectOne((request) => request.url.endsWith(usagePath));
    expect(usage.request.method).toBe('GET');
    usage.flush({
      signups: [
        {
          order_id: 'start',
          class_id: 'art',
          name: ' Art ',
          class_date: '2020-01-01',
          price: 80,
          promo_code: ' SAVE/20 ',
          create_date: '2026-03-01T00:00:00',
          promo_discount: { price: 100, discount_amount: 20 },
        },
        { order_id: 'end', class_id: 'art', price: 40, create_date: '2026-03-31T23:59:59' },
        { order_id: 'outside', class_id: 'art', create_date: '2026-04-01T00:00:00' },
        { order_id: 'other-class', class_id: 'music', create_date: '2026-03-15T12:00:00' },
      ],
    });
    http
      .expectOne((request) => request.url.endsWith(classesPath))
      .flush([
        { class_id: 'art', name: 'Art' },
        { class_id: 'music', name: 'Music' },
      ]);
    page.filterForm.setValue({
      classes: ['art'],
      dateRange: [new Date(2026, 2, 1), new Date(2026, 2, 31)],
    });
    page.applyFilter();
    expect(page.rows().map((row) => row.orderId)).toEqual(['start', 'end']);
    expect(page.rows()[0]).toMatchObject({
      className: 'Art',
      price: 100,
      paidAmountWithPromo: 80,
      discountAmount: 20,
      promocodeName: 'SAVE/20',
    });
    expect(page.loading()).toBe(false);
    page.filterForm.controls.classes.setValue([]);
    page.applyFilter();
    expect(page.rows()).toHaveLength(4);
  });

  it('cancels an old promo request on selection change', () => {
    page.load();
    const usage = http.expectOne((request) => request.url.endsWith(usagePath));
    const classes = http.expectOne((request) => request.url.endsWith(classesPath));
    page.promoCode = 'NEW';
    page.ngOnChanges();
    expect(usage.cancelled).toBe(true);
    expect(classes.cancelled).toBe(true);
    http
      .expectOne((request) => request.url.endsWith('/usage/NEW/class/signups'))
      .flush({ signups: [] });
    http.expectOne((request) => request.url.endsWith(classesPath)).flush([]);
    expect(page.rows()).toEqual([]);
  });

  it('reports failures and retries without fabricating a successful report', () => {
    page.load();
    const classes = http.expectOne((request) => request.url.endsWith(classesPath));
    http
      .expectOne((request) => request.url.endsWith(usagePath))
      .flush({}, { status: 500, statusText: 'Failed' });
    expect(classes.cancelled).toBe(true);
    expect(page.loading()).toBe(false);
    expect(page.errorMessage()).toContain('Unable to load');
    page.load();
    http.expectOne((request) => request.url.endsWith(usagePath)).flush({ signups: [] });
    http.expectOne((request) => request.url.endsWith(classesPath)).flush([]);
    expect(page.errorMessage()).toBe('');
  });

  it('does not issue tenant requests without organization context', () => {
    session = null;
    page.load();
    http.expectNone(() => true);
    expect(page.errorMessage()).toContain('organization');
  });
});
