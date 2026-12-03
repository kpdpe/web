vi.mock(
  "@syncfusion/ej2-angular-buttons",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-inputs",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-grids",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-popups",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-dropdowns",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
import { TestBed } from "@angular/core/testing";
import { HttpClient, provideHttpClient } from "@angular/common/http";
import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
import { ActivatedRoute, convertToParamMap } from "@angular/router";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { SponsorshipOrdersComponent } from "./sponsorship-orders.component";
import { SponsorshipService } from "./sponsorship.service";
import { ApiClientService } from "../../core/api/api-client.service";
import { SponsorshipOrder } from "./sponsorship-order.model";

describe("Sponsorship order list and admission claims", () => {
  let page: SponsorshipOrdersComponent;
  let http: HttpTestingController;
  const order: SponsorshipOrder = {
    order_id: "order",
    event_id: "event",
    package_name: "Gold",
    email: "payer@example.test",
    quantity: 1,
    base_amount: 200,
    create_date: "2026-09-27T12:00:00Z",
    payment_state: "paid",
    fulfillment_state: "complete",
    included_admissions: 3,
    admissions_claimed: 0,
    claimable: true,
    ticket_ids: [],
  };
  const claimRequest = () =>
    http.expectOne(
      (request) =>
        request.method === "POST" &&
        request.url.endsWith(
          "/organization/org/sponsorship/orders/order/claims",
        ),
    );
  beforeEach(() => {
    TestBed.resetTestingModule();
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ApiClientService,
          useFactory: (client: HttpClient) => new ApiClientService(client),
          deps: [HttpClient],
        },
        {
          provide: SponsorshipService,
          useFactory: (api: ApiClientService, sessions: AuthSessionService) =>
            new SponsorshipService(api, sessions),
          deps: [ApiClientService, AuthSessionService],
        },
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountId: "staff",
              organizationId: "org",
              accountType: "staff",
            }),
          },
        },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap({}) } },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    page = TestBed.runInInjectionContext(
      () => new SponsorshipOrdersComponent(),
    );
  });
  function openOrder(value: SponsorshipOrder): void {
    page.open(value);
    http.expectOne(request => request.url.endsWith('/sponsorship/orders/' + value.order_id + '/logo'))
      .flush({ package_name: value.package_name, status: 'missing' });
  }
  it('loads the logo automatically and cancels loading when details close', () => {
    page.open(order);
    const request = http.expectOne(r => r.url.endsWith('/sponsorship/orders/order/logo'));
    expect(request.request.body.action).toBe('view');
    expect(page.logoBusy()).toBe(true);
    page.close();
    expect(request.cancelled).toBe(true);
    expect(page.selected()).toBeNull();
    expect(page.logoBusy()).toBe(false);
  });
  it('keeps load failures distinct from a missing logo', () => {
    page.open(order);
    http.expectOne(r => r.url.endsWith('/sponsorship/orders/order/logo'))
      .flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.logoError()).toContain('Unable to load');
    expect(page.logoOrder()).toEqual(order);
    expect(page.logoBusy()).toBe(false);
  });
  it('uploads through a scoped private grant and retains changes when saving fails', () => {
    openOrder(order);
    const editor = { discard: vi.fn() };
    page.saveLogo('test-image', editor as any);
    const grant = http.expectOne(r => r.url.endsWith('/sponsorship/orders/order/logo'));
    expect(grant.request.body).toMatchObject({ action: 'manage_link', event_id: 'event', event_type: 'event' });
    grant.flush({ manage_url: 'https://example.test/manage#private-grant' });
    const upload = http.expectOne(r => r.url.endsWith('/sponsorship/logos/manage'));
    expect(upload.request.body).toEqual({ token: 'private-grant', action: 'upload', image: 'test-image' });
    upload.flush({}, { status: 503, statusText: 'Unavailable' });
    expect(editor.discard).not.toHaveBeenCalled();
    expect(page.logoError()).toContain('retained');
    page.saveLogo('test-image', editor as any);
    http.expectOne(r => r.url.endsWith('/sponsorship/orders/order/logo')).flush({ manage_url: 'https://example.test/manage#new-grant' });
    http.expectOne(r => r.url.endsWith('/sponsorship/logos/manage')).flush({ status: 'awaiting_review', pending_url: 'https://example.test/logo.png' });
    expect(editor.discard).toHaveBeenCalledOnce();
    expect(page.logoDetails()?.status).toBe('awaiting_review');
  });
  afterEach(() => {
    page.ngOnDestroy();
    http.verify();
  });
  it.each(["event", "raffle", "auction"] as const)(
    "combines all %s records and pages with names and newest orders first",
    (channel) => {
      page.moduleType = channel;
      page.moduleData = [
        { event_id: "first", name: "First", event_type: channel },
        { event_id: "second", name: "Second", event_type: channel },
        { event_id: "wrong", event_type: "other" },
      ];
      page.ngOnChanges();
      http
        .expectOne((request) =>
          request.url.endsWith("event_id=first&event_type=" + channel),
        )
        .flush({
          orders: [{ ...order, order_id: "older", event_id: "first" }],
          next_cursor: "next+cursor",
        });
      http
        .expectOne((request) =>
          request.url.endsWith("event_id=second&event_type=" + channel),
        )
        .flush({
          orders: [
            {
              ...order,
              order_id: "newer",
              event_id: "second",
              create_date: "2026-10-18T00:00:00Z",
            },
          ],
          next_cursor: null,
        });
      expect(page.loading()).toBe(true);
      http
        .expectOne((request) => request.url.endsWith("cursor=next%2Bcursor"))
        .flush({
          orders: [
            {
              ...order,
              order_id: "oldest",
              event_id: "first",
              create_date: "2026-01-01T00:00:00Z",
            },
          ],
          next_cursor: null,
        });
      expect(page.rows().map((row) => [row.order_id, row.module_name])).toEqual(
        [
          ["newer", "Second"],
          ["older", "First"],
          ["oldest", "First"],
        ],
      );
      expect(page.loading()).toBe(false);
      page.ngOnChanges();
      http.expectNone((request) => request.url.includes("/sponsorship/orders"));
    },
  );
  it("loads records arriving asynchronously and cancels obsolete requests", () => {
    page.ngOnChanges();
    http.expectNone((request) => request.url.includes("/sponsorship/orders"));
    page.moduleData = [{ auction_id: "first" }];
    page.moduleType = "auction";
    page.ngOnChanges();
    const first = http.expectOne((request) =>
      request.url.includes("event_id=first"),
    );
    page.moduleData = [{ auction_id: "second" }];
    page.ngOnChanges();
    expect(first.cancelled).toBe(true);
    http
      .expectOne((request) => request.url.includes("event_id=second"))
      .flush({ orders: [], next_cursor: null });
    expect(page.rows()).toEqual([]);
    expect(page.failed()).toBe(false);
  });
  it("does not present partial results as a complete list when a record fails", () => {
    page.moduleData = [{ event_id: "first" }, { event_id: "second" }];
    page.ngOnChanges();
    http
      .expectOne((request) => request.url.includes("event_id=first"))
      .flush({ orders: [order], next_cursor: null });
    http
      .expectOne((request) => request.url.includes("event_id=second"))
      .flush({}, { status: 503, statusText: "Unavailable" });
    expect(page.rows()).toEqual([]);
    expect(page.failed()).toBe(true);
    expect(page.loading()).toBe(false);
  });
  it("uses the selected order record for claims in the combined list", () => {
    openOrder({ ...order, event_id: "second-event" });
    page.issue();
    const request = claimRequest();
    expect(request.request.body.event_id).toBe("second-event");
    request.flush({ claim_id: "claim", ticket_ids: [], admissions_claimed: 1 });
  });
  it("keeps the same claim UUID and quantity after a lost response and page recreation", () => {
    page.rows.set([order]);
    openOrder(order);
    page.quantity.set(2);
    page.issue();
    const first = claimRequest();
    const original = first.request.body;
    expect(original.event_type).toBe("event");
    first.flush({}, { status: 504, statusText: "Timeout" });
    page.ngOnDestroy();
    page = TestBed.runInInjectionContext(
      () => new SponsorshipOrdersComponent(),
    );
    page.rows.set([order]);
    openOrder(order);
    expect(page.retryClaim()).toBe(true);
    page.quantity.set(1);
    page.issue();
    const retry = claimRequest();
    expect(retry.request.body).toEqual(original);
    retry.flush({
      claim_id: original.claim_id,
      ticket_order_id: "tickets",
      ticket_ids: ["tickets_1", "tickets_2"],
      admissions_claimed: 2,
    });
    expect(page.selected()?.ticket_ids.length).toBe(2);
    expect(page.retryClaim()).toBe(false);
  });
  it("blocks double submission and invalid quantities", () => {
    openOrder(order);
    page.quantity.set(4);
    page.issue();
    http.expectNone((request) => request.method === "POST");
    page.quantity.set(1);
    page.issue();
    page.issue();
    claimRequest().flush({
      claim_id: "claim",
      ticket_order_id: "tickets",
      ticket_ids: ["tickets_1"],
      admissions_claimed: 1,
    });
    expect(page.claiming()).toBe(false);
  });
  it("requires refreshing after a rejected claim", () => {
    openOrder(order);
    page.issue();
    claimRequest().flush({}, { status: 409, statusText: "Conflict" });
    expect(page.selected()).toBeNull();
    expect(page.message()).toContain("Refresh");
    expect(page.retryClaim()).toBe(false);
  });
});
