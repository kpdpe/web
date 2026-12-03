import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject, of, Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, RadioButtonModule: class {}, ButtonComponent: class {}, RadioButtonComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ NumericTextBoxModule: class {}, TextBoxModule: class {}, NumericTextBoxComponent: class {}, TextBoxComponent: class {} }));
import { PublicTicketsComponent } from './public-tickets.component';
import { AdmissionPackage, PublicTicketsService, TicketPage } from './public-tickets.service';

describe('Public tickets', () => {
  let service: { view: ReturnType<typeof vi.fn>; access: ReturnType<typeof vi.fn>; claim: ReturnType<typeof vi.fn>; resend: ReturnType<typeof vi.fn> };
  let fragment: BehaviorSubject<string>;
  const packageItem: AdmissionPackage = { order_id: 'package-order', package_name: 'Gold', amount_paid: 100,
    benefits: ['Logo'], included_admissions: 4, claimed_admissions: 0, remaining_admissions: 4, claimable: true };
  const page: TicketPage = { orders: [{ order_id: 'parent', order_number: 'SP-42', email: 'buyer@example.test',
    event: null, tickets: [], sponsorships: [packageItem] }], next_cursor: null };
  beforeEach(() => {
    sessionStorage.clear();
    fragment = new BehaviorSubject('signed-link');
    service = { view: vi.fn(() => of(page)), access: vi.fn(() => of({ message: 'Check email' })),
      claim: vi.fn(() => of({})), resend: vi.fn(() => of({ message: 'Sent existing ticket' })) };
    TestBed.configureTestingModule({ providers: [
      { provide: PublicTicketsService, useValue: service },
      { provide: ActivatedRoute, useValue: { fragment,
        queryParamMap: of(convertToParamMap({ orderid: 'parent', eventtype: 'event' })) } },
    ] });
  });
  function component() {
    const value = TestBed.runInInjectionContext(() => new PublicTicketsComponent());
    value.ngOnInit();
    return value;
  }
  it('defaults to claiming all remaining admissions for the purchase email', () => {
    const value = component();
    value.selectPackage(packageItem);
    expect(value.mode).toBe('self');
    expect(value.selfQuantity).toBe(4);
    value.send();
    expect(service.claim.mock.calls[0][1]).toMatchObject({ orderid: 'package-order', mode: 'self', quantity: 4, recipients: [] });
  });
  it('rejects guest over-claims before posting', () => {
    const value = component();
    value.selectPackage(packageItem);
    value.mode = 'guests';
    value.recipients = [{ name: 'Guest', email: 'guest@example.test', quantity: 5 }];
    value.send();
    expect(service.claim).not.toHaveBeenCalled();
    expect(value.error()).toContain('remaining balance');
  });
  it('preserves the exact claim through an uncertain response and page reload', () => {
    service.claim.mockReturnValue(throwError(() => ({ status: 500 })));
    const value = component();
    value.selectPackage(packageItem);
    value.send();
    const initial = service.claim.mock.calls[0][1];
    const reloaded = component();
    expect(reloaded.pending).toEqual(initial);
    reloaded.send();
    expect(service.claim.mock.calls[1][1]).toEqual(initial);
  });
  it('prevents double submission while sending', () => {
    service.claim.mockReturnValue(new Subject());
    const value = component();
    value.selectPackage(packageItem);
    value.send();
    value.send();
    expect(service.claim).toHaveBeenCalledTimes(1);
  });
  it('ignores stale responses after the access link changes', () => {
    const old = new Subject<TicketPage>();
    service.view.mockReturnValueOnce(old).mockReturnValueOnce(of({ orders: [], next_cursor: null }));
    const value = component();
    fragment.next('another-link');
    old.next(page);
    expect(value.orders()).toEqual([]);
  });
  it('claims a large self allocation in recoverable batches', () => {
    const value = component();
    value.selectPackage({ ...packageItem, included_admissions: 102, remaining_admissions: 102 });
    value.send();
    expect(service.claim.mock.calls.map(call => call[1].quantity)).toEqual([50, 50, 2]);
    expect(new Set(service.claim.mock.calls.map(call => call[1].claim_id)).size).toBe(3);
  });
  it('resends existing tickets without using the claim endpoint', () => {
    component().resend('existing_1');
    expect(service.resend).toHaveBeenCalledWith('signed-link', 'existing_1');
    expect(service.claim).not.toHaveBeenCalled();
  });
});
