import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { IndividualPledgeHistoryComponent } from './individual-pledge-history.component';
import { IndividualService } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Pledge payment receipt links', () => {
  const session = { accountId: 'donor', accountType: 'individual' };
  const api = { getPledgeHistory: vi.fn(), getDonationRows: vi.fn() };
  let page: IndividualPledgeHistoryComponent;
  beforeEach(() => {
    vi.resetAllMocks();
    api.getPledgeHistory.mockReturnValue(of({ pledge_payments: [
      { transaction_id: 'paid', target_source_type: 'campaign' },
      { accepted_manually: true },
    ] }));
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ organization_id: 'org', donor_contact_id: 'donor', donor_pledge_id: 'pledge' }) } } },
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: IndividualService, useValue: api },
    ] });
    page = TestBed.runInInjectionContext(() => new IndividualPledgeHistoryComponent());
  });
  it('joins receipts by transaction ID from the payer-scoped report only', () => {
    api.getDonationRows.mockReturnValue(of([{ transactionid: 'paid', donationtype: 'pledge', taxReceiptURL: 'https://example.org/receipt' }]));
    page.ngOnInit();
    expect(api.getDonationRows).toHaveBeenCalledWith(session);
    expect(page.rows()[0]).toMatchObject({ donationType: 'pledge', receiptUrl: 'https://example.org/receipt' });
    expect(page.rows()[1]['receiptUrl']).toBe('');
  });
  it('does not create unsafe or fabricated receipt links', () => {
    api.getDonationRows.mockReturnValue(of([{ transactionid: 'paid', taxReceiptURL: 'javascript:alert(1)' }]));
    page.ngOnInit();
    expect(page.rows()[0]['receiptUrl']).toBe('');
  });
  it('retains payment history when the receipt report fails', () => {
    api.getDonationRows.mockReturnValue(throwError(() => new Error('Unavailable')));
    page.ngOnInit();
    expect(page.rows()).toHaveLength(2);
    expect(page.receiptError()).toContain('could not be loaded');
  });
});
