import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Subject, of, throwError } from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { PlatformDashboardComponent } from './platform-dashboard.component';
import { PlatformDashboard, PlatformDashboardService } from './platform-dashboard.service';

vi.mock('@syncfusion/ej2-angular-charts', () => ({
  AccumulationChartModule: class {}, AccumulationTooltipService: class {},
  ChartModule: class {}, CategoryService: class {}, LegendService: class {}, LineSeriesService: class {},
  PieSeriesService: class {}, StackingColumnSeriesService: class {}, TooltipService: class {},
  ChartComponent: class {}, SeriesCollectionDirective: class {}, SeriesDirective: class {},
  AccumulationChartComponent: class {}, AccumulationSeriesCollectionDirective: class {}, AccumulationSeriesDirective: class {},
}));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));

describe('Platform Dashboard data isolation', () => {
  const session = signal<AuthSession | null>({ token: 'operator-a' } as AuthSession);
  const getDashboard = vi.fn();
  const response: PlatformDashboard = {
    environment: 'dev', start: '', end: '',
    metrics: { donations: { value: 500, change: 25, note: 'All organizations' } },
    volume: [], revenue: null, channels: [],
  };
  beforeEach(() => {
    session.set({ token: 'operator-a' } as AuthSession);
    getDashboard.mockReset().mockReturnValue(of(response));
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session } },
      { provide: PlatformDashboardService, useValue: { getDashboard } },
    ] });
  });
  it('loads only the protected platform contract', () => {
    const component = TestBed.runInInjectionContext(() => new PlatformDashboardComponent());
    TestBed.tick();
    expect(getDashboard).toHaveBeenCalledWith(30);
    expect(component.cards().map(card => card.label)).toEqual(['Total Donations', 'Platform Revenue', 'Active Organizations', 'New Organizations', 'Active Campaigns/Events', 'Total Donors', 'Payouts to Nonprofits']);
    expect(component.data()).toEqual(response);
  });
  it('cancels stale results and clears financial data on account changes', () => {
    const pending = new Subject<PlatformDashboard>();
    getDashboard.mockReturnValueOnce(pending);
    const component = TestBed.runInInjectionContext(() => new PlatformDashboardComponent());
    TestBed.tick();
    session.set(null); TestBed.tick();
    pending.next(response);
    expect(component.data()).toBeNull();
  });
  it('refreshes on period changes without retaining previous totals', () => {
    const component = TestBed.runInInjectionContext(() => new PlatformDashboardComponent());
    TestBed.tick();
    getDashboard.mockReturnValue(new Subject());
    component.days.set(60); TestBed.tick();
    expect(component.data()).toBeNull();
    expect(component.loading()).toBe(true);
    expect(getDashboard).toHaveBeenLastCalledWith(60);
  });
  it('shows access denied without falling back to organization SQL', () => {
    getDashboard.mockReturnValue(throwError(() => ({ status: 403 })));
    const component = TestBed.runInInjectionContext(() => new PlatformDashboardComponent());
    TestBed.tick();
    expect(component.data()).toBeNull();
    expect(component.error()).toContain('do not have access');
  });
  it('never supplies selected organization IDs to the endpoint', () => {
    const get = vi.fn().mockReturnValue(of(response));
    TestBed.overrideProvider(ApiClientService, { useValue: { get } });
    const service = TestBed.runInInjectionContext(() => new PlatformDashboardService());
    service.getDashboard(90).subscribe();
    expect(get).toHaveBeenCalledExactlyOnceWith('/operations/dashboard?days=90');
  });
});
