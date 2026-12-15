import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { DonationTrackingComponent } from './donation-tracking.component';
import { IndividualService } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Donation tracking source parity', () => {
  it('keeps the all-time total independent of the date-filtered grid', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'donor' }) } },
        {
          provide: IndividualService,
          useValue: {
            getDonationTotal: () => of(1785.78),
            getDonationRows: () =>
              of([
                { transactionDate: new Date(2026, 0, 1), amount: 25 },
                { transactionDate: new Date(2025, 0, 1), amount: 10 },
              ]),
          },
        },
      ],
    });
    const component = TestBed.runInInjectionContext(() => new DonationTrackingComponent());
    component.ngOnInit();
    component.form.controls.dateRange.setValue([new Date(2026, 0, 1), new Date(2026, 0, 1)]);
    component.applyFilter();
    expect(component.rows()).toHaveLength(1);
    expect(component.totalDonation()).toBe(1785.78);
    expect(component.years()).toEqual([2026, 2025]);
    expect(component.receiptUrl('javascript:alert(1)')).toBe('');
    const grid = { search: vi.fn(), excelExport: vi.fn() };
    component.grid = grid as never;
    component.searchDonations('General Fund');
    expect(grid.search).toHaveBeenLastCalledWith('General Fund');
    component.searchDonations(undefined);
    expect(grid.search).toHaveBeenLastCalledWith('');
    component.exportDonations();
    expect(grid.excelExport).toHaveBeenCalledWith({ fileName: 'Campaign Donations.xlsx' });
  });
});

const pdf = vi.hoisted(() => ({
  addImage: vi.fn(),
  setFontSize: vi.fn(),
  setFont: vi.fn(),
  getTextWidth: () => 50,
  text: vi.fn(),
  setDrawColor: vi.fn(),
  setLineWidth: vi.fn(),
  line: vi.fn(),
  save: vi.fn(),
  internal: { pageSize: { getWidth: () => 210 } },
  lastAutoTable: { finalY: 100 },
}));
const renderTable = vi.hoisted(() => vi.fn());
vi.mock('jspdf', () => ({
  default: class {
    constructor() {
      return pdf;
    }
  },
}));
vi.mock('jspdf-autotable', () => ({ default: renderTable }));

describe('Donation PDF export', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthSessionService, useValue: {} },
        { provide: IndividualService, useValue: {} },
      ],
    });
  });
  it('requires a year before generating a document', async () => {
    const component = TestBed.runInInjectionContext(() => new DonationTrackingComponent());
    await component.downloadPDF();
    expect(component.error()).toContain('select a year');
    expect(pdf.save).not.toHaveBeenCalled();
  });
  it('exports the entire selected year with organization subtotals independently of grid pagination', async () => {
    const component = TestBed.runInInjectionContext(() => new DonationTrackingComponent());
    component.selectedYear = 2026;
    component.allRows.set([
      {
        transactiondate: '2026-01-02T12:00:00',
        giveamount: '25',
        organizationname: 'First',
        transactionid: 'one',
      },
      {
        transactiondate: '2026-02-02T12:00:00',
        giveamount: '5',
        organizationname: 'First',
        transactionid: 'two',
      },
      {
        transactiondate: '2026-03-02T12:00:00',
        giveamount: '10',
        organizationname: 'Second',
        transactionid: 'three',
      },
      { transactiondate: '2025-01-02T12:00:00', giveamount: '999', organizationname: 'Excluded' },
    ]);
    component.rows.set([]);
    await component.downloadPDF();
    const body = renderTable.mock.calls[0][1].body;
    expect(body).toHaveLength(6);
    expect(body[0]).toEqual(['First', 'one', '01/02/2026', '$25.00']);
    expect(body[2][1].content).toBe('$30.00');
    expect(body[5][1].content).toBe('$40.00');
    expect(pdf.save).toHaveBeenCalledWith('Tax_Donations_2026.pdf');
    expect(component.exportingPdf()).toBe(false);
  });
  it('reports a rendering failure and permits retry', async () => {
    const component = TestBed.runInInjectionContext(() => new DonationTrackingComponent());
    component.selectedYear = 2026;
    pdf.addImage.mockImplementationOnce(() => {
      throw Error('Image unavailable');
    });
    await component.downloadPDF();
    expect(component.error()).toContain('Unable to download');
    expect(component.exportingPdf()).toBe(false);
    expect(pdf.save).not.toHaveBeenCalled();
    await component.downloadPDF();
    expect(component.error()).toBe('');
    expect(pdf.save).toHaveBeenCalledOnce();
  });
});

vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
