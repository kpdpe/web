vi.mock('@syncfusion/ej2-angular-navigations', () => ({ MenuModule: class {}, MenuComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, RowDDService: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, PageService: class {}, SearchService: class {}, SortService: class {} }));
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { IndividualPledgeHistoryComponent } from './individual-pledge-history.component';
import { IndividualService } from './individual.service';

describe('Pledge payment metadata from history', () => {
  const api = { getPledgeHistory: vi.fn(), getDonationRows: vi.fn() };
  let page: IndividualPledgeHistoryComponent;
  beforeEach(() => {
    vi.resetAllMocks();
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ organization_id: 'org', donor_contact_id: 'donor', donor_pledge_id: 'pledge' }) } } },
      { provide: IndividualService, useValue: api },
    ] });
    page = TestBed.runInInjectionContext(() => new IndividualPledgeHistoryComponent());
  });

  it('shows type and receipt immediately without querying reporting', () => {
    api.getPledgeHistory.mockReturnValue(of({ balance: 800, pledge_payments: [
      { transaction_id: 'paid', pledge_amount: 200, donation_type: 'pledge', tax_receipt_url: 'https://example.org/receipt.pdf' },
    ] }));
    page.ngOnInit();
    expect(page.rows()[0]).toMatchObject({ donationType: 'pledge', receiptUrl: 'https://example.org/receipt.pdf', pledge_amount: 200 });
    expect(page.details()?.['balance']).toBe(800);
    expect(api.getDonationRows).not.toHaveBeenCalled();
  });

  it('retains history when payment metadata is absent', () => {
    api.getPledgeHistory.mockReturnValue(of({ pledge_payments: [{ transaction_id: 'pending' }, { accepted_manually: true }] }));
    page.ngOnInit();
    expect(page.rows()).toHaveLength(2);
    expect(page.rows().every(row => row['receiptUrl'] === '')).toBe(true);
    expect(api.getDonationRows).not.toHaveBeenCalled();
  });

  it.each(['javascript:alert(1)', 'https://user:secret@example.org/receipt', '/invented/receipt'])('rejects unsafe receipt %s', receipt => {
    api.getPledgeHistory.mockReturnValue(of({ pledge_payments: [{ tax_receipt_url: receipt }] }));
    page.ngOnInit();
    expect(page.rows()[0]['receiptUrl']).toBe('');
  });
});
