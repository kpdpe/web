import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ReferralProgramComponent } from './referral-program.component';
import { OperationsService } from './operations.service';
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));

describe('Shared Referral Program screen', () => {
  const getReferralPrograms = vi.fn();
  beforeEach(() => {
    getReferralPrograms.mockReset().mockReturnValue(of([
      { program_id: 'older', program_name: 'Partner Program', start_date: '2026-01-01' },
      { program_id: 'newer', program_name: 'Community', start_date: '2026-09-01' },
    ]));
    TestBed.configureTestingModule({ providers: [{ provide: OperationsService, useValue: { getReferralPrograms } }] });
  });
  it('loads the existing service and preserves newest-first ordering and search', () => {
    const page = TestBed.runInInjectionContext(() => new ReferralProgramComponent());
    page.ngOnInit();
    expect(getReferralPrograms).toHaveBeenCalledOnce();
    expect(page.filteredReferralPrograms().map(row => row.program_id)).toEqual(['newer', 'older']);
    page.searchTerm.set('  PARTNER ');
    expect(page.filteredReferralPrograms().map(row => row.program_id)).toEqual(['older']);
    page.searchTerm.set('');
    expect(page.filteredReferralPrograms().length).toBe(2);
  });
  it('surfaces load failures and stops loading', () => {
    getReferralPrograms.mockReturnValue(throwError(() => new Error('Unavailable')));
    const page = TestBed.runInInjectionContext(() => new ReferralProgramComponent());
    page.ngOnInit();
    expect(page.errorMessage()).toBe('Unable to load referral programs.');
    expect(page.loading()).toBe(false);
  });
});