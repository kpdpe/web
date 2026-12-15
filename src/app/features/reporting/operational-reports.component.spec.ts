import { TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { OperationalReportsComponent, OperationalReport } from './operational-reports.component';
import { ReportingService, SqlReportResponse } from './reporting.service';

vi.mock(
  '@syncfusion/ej2-angular-charts',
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

function setup(report: OperationalReport) {
  const service = {
    runSql: vi.fn(() => of<SqlReportResponse>({ data_set: [] })),
    getChannelActivities: vi.fn(() => of({})),
  };
  TestBed.configureTestingModule({ providers: [{ provide: ReportingService, useValue: service }] });
  const component = TestBed.runInInjectionContext(() => new OperationalReportsComponent());
  component.report = report;
  component.criteria = {
    organizationId: 'organization-one',
    startDate: new Date(2026, 0, 1),
    endDate: new Date(2026, 8, 26),
    campaignIds: ['campaign-one'],
    channels: ['store'],
  };
  return { component, service };
}

describe('Operational reporting behavior', () => {
  it('formats four fee cards and keeps transaction counts with their source metrics', () => {
    const { component } = setup('platformfees');
    component.results.set({
      donorFees: { failed: false, rows: [{ feepaidbydonor: 75 }] },
      organizationFees: { failed: false, rows: [{ feepaidbyorg: 25 }] },
      participation: { failed: false, rows: [{ actualpctpaidbyorg: 1.5, coveringdonorstranspct: 75, coveringorgtranspct: 25, countdonorcovertrans: 3, countdonornotcovertrans: 1, totaltransactions: 4 }] },
      fees: { failed: false, rows: [{ transyear: 2026, transmonth: 1, noorgcoveringtrans: 1, nodonorcoveringtrans: 3, nooftransinmonth: 4 }] },
    });
    expect(component.cards().map(card => card.value)).toEqual(['$75.00', '$25.00', '1.50%', '75.00%']);
    expect(component.cards()[3].detail).toContain('3 of 4 Transactions');
    expect(component.chartSummaryGroups('fees').map(group => group.items[0])).toEqual([
      { label: '# 1', value: '25.00%' }, { label: '# 3', value: '75.00%' }, { label: '# 4', value: '' },
    ]);
  });

  it('formats promo percentages and does not turn a failed summary into zeros', () => {
    const { component } = setup('promocodes');
    component.results.set({ promoSummary: { failed: false, rows: [{ promotransactions: 3, promodiscount: 15, pctpromorevenue: 12.5, promoredeempct: 50 }] } });
    expect(component.cards().map(card => card.value)).toEqual(['3', '$15.00', '12.50%', '50.00%']);
    component.results.set({ promoSummary: { failed: true, rows: [] } });
    expect(component.cards().every(card => card.value === '—')).toBe(true);
  });

  it('groups payment summaries into Web cards without mixing counts and averages', () => {
    const { component } = setup('donoractivity');
    component.results.set({ donations: { failed: false, rows: [
      { donationtype: 'onetime', totaldonation: 120, donationcount: 3, year: 2026, month: 1 },
      { donationtype: 'onetime', totaldonation: 80, donationcount: 1, year: 2026, month: 2 },
      { donationtype: 'recurring', totaldonation: 30, donationcount: 2, year: 2026, month: 1 },
    ] } });
    expect(component.chartSummaryGroups('donations')).toEqual([
      { title: 'One Time', items: [{ label: '# 4', value: '$200.00' }, { label: 'Avg', value: '$50.00' }] },
      { title: 'Recurring', items: [{ label: '# 2', value: '$30.00' }, { label: 'Avg', value: '$15.00' }] },
      { title: 'Pledge', items: [{ label: '# 0', value: '$0.00' }, { label: 'Avg', value: '$0.00' }] },
    ]);
  });

  it('keeps calendar-month channel activity in its intended month', () => {
    const { component } = setup('channelactivity');
    component.results.set({
      activity: {
        failed: false,
        rows: [{ monthly_activities: [{ month: '2026-03-01', activity: { created_count: 5 } }] }],
      },
    });
    const row = component.chartData('monthlyActivity')[0];
    expect(row['date']).toEqual(new Date(2026, 2, 1));
    expect(row['created']).toBe(5);
  });
  for (const [report, queryCount] of [
    ['donoractivity', 4],
    ['channelactivity', 1],
    ['segmentation', 2],
    ['platformfees', 4],
    ['promocodes', 3],
  ] as const) {
    it(`loads the complete ${report} query set`, () => {
      const { component, service } = setup(report);
      component.ngOnChanges();
      expect(service.runSql).toHaveBeenCalledTimes(queryCount);
      expect(component.loading()).toBe(false);
      expect(component.hasErrors()).toBe(false);
      if (report === 'channelactivity')
        expect(service.getChannelActivities).toHaveBeenCalledWith(
          'organization-one',
          '2026-01-01',
          '2026-09-26',
          false,
        );
    });
  }

  it('does not present a failed fee query as zero and preserves other results', () => {
    const { component, service } = setup('platformfees');
    service.runSql.mockReturnValueOnce(throwError(() => new Error('Unavailable')));
    service.runSql.mockReturnValueOnce(of({ data_set: [{ feepaidbyorg: 25 }] }));
    component.ngOnChanges();
    expect(component.hasErrors()).toBe(true);
    expect(component.cards()[0].value).toBe('—');
    expect(component.cards()[1].value).toBe('$25.00');
  });

  it('cancels the previous query set when filters are cleared', () => {
    const { component, service } = setup('segmentation');
    const pending = new Subject<SqlReportResponse>();
    service.runSql.mockReturnValue(pending);
    component.ngOnChanges();
    expect(pending.observed).toBe(true);
    component.criteria = null;
    component.ngOnChanges();
    expect(pending.observed).toBe(false);
    expect(component.loading()).toBe(false);
    expect(component.results()).toEqual({});
  });

  it('separates forecast payment types, pads their common dates, and rejects invalid months', () => {
    const { component } = setup('donoractivity');
    component.results.set({
      forecast: {
        failed: false,
        rows: [
          {
            donationtype: 'recurring',
            transactionyear: 2026,
            transactionmonth: 9,
            totaldonation: '100',
          },
          {
            donationtype: 'pledge',
            transactionyear: 2026,
            transactionmonth: 10,
            totaldonation: '200',
          },
          {
            donationtype: 'pledge',
            transactionyear: 2026,
            transactionmonth: 99,
            totaldonation: '300',
          },
        ],
      },
    });
    expect(
      component.seriesData('forecast', 'recurring').map((row) => row['totaldonation']),
    ).toEqual([100, 0]);
    expect(component.seriesData('forecast', 'pledge').map((row) => row['totaldonation'])).toEqual([
      0, 200,
    ]);
    expect(component.chartSummary('forecast')).toEqual([
      { label: 'Recurring — Total Donations', value: '$100.00' },
      { label: 'Recurring — Positive forecast periods', value: '1' },
      { label: 'Recurring — Average', value: '$100.00' },
      { label: 'Pledge — Total Donations', value: '$200.00' },
      { label: 'Pledge — Positive forecast periods', value: '1' },
      { label: 'Pledge — Average', value: '$200.00' },
      { label: 'Overall — Total Donations', value: '$300.00' },
      { label: 'Overall — Positive forecast periods', value: '2' },
      { label: 'Overall — Average', value: '$150.00' },
    ]);
  });
});
