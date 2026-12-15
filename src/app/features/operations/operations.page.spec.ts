import { OperationsAccessService } from '../../core/auth/operations-access.service';
vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsPage } from './operations.page';
import { OperationsService, SqlOperationsResponse } from './operations.service';

// This is a request-lifecycle test; browser checks exercise the real Syncfusion controls.
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

describe('Operations tab requests', () => {
  it('cancels the previous request and clears rows when switching insight views', () => {
    const first = new Subject<SqlOperationsResponse>();
    const second = new Subject<SqlOperationsResponse>();
    const runSql = vi.fn().mockReturnValueOnce(first).mockReturnValueOnce(second);
    TestBed.configureTestingModule({ providers: [FormBuilder, { provide: OperationsAccessService, useValue: { hasModuleAccess: () => true } },
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: 'test', organizationId: 'test' }) } },
      { provide: OperationsService, useValue: { runSql } },
    ] });
    const page = TestBed.runInInjectionContext(() => new OperationsPage());
    expect(page.parentTabs.map(tab => tab.id)).toEqual(['organization', 'individual']);
    page.additionalInsights.set(true);
    page.reportOrganization.set('test');
    page.ngOnInit();
    expect(page.parentTab()).toBe('organization');
    expect(page.parentTabIndex()).toBe(0);
    first.next({ data_set: [{ metric: 'old' }] });
    page.selectSide('finance-channel-revenue');
    expect(first.observed).toBe(false);
    expect(page.insightRows()).toEqual([]);
    first.next({ data_set: [{ metric: 'stale' }] });
    second.next({ data_set: [{ metric: 'current' }] });
    expect(page.insightRows()).toEqual([{ metric: 'current' }]);
    page.ngOnDestroy();
    expect(second.observed).toBe(false);
  });
});
