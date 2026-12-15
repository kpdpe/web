import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Subject } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MeasurementDashboardPage } from './measurement-dashboard.page';
import { MeasurementDashboardService } from './measurement-dashboard.service';
import { AuthSessionService } from '../../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../../core/auth/operations-access.service';
import { MeasurementDashboard } from './measurement-dashboard.model';

// Lifecycle tests do not render vendor controls; real controls are covered by the isolated browser checks.
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));

describe('Optimization dashboard lifecycle', () => {
  const session = signal<object | null>({ accountId: 'operator' });
  const access = signal<{ allowed: boolean; can_delegate: boolean; is_platform_operator: boolean; allowed_operations_modules?: string[] }>({ allowed: true, can_delegate: false, is_platform_operator: true });
  const read = vi.fn();
  let response: Subject<MeasurementDashboard>;
  beforeEach(() => {
    session.set({ accountId: 'operator' });
    access.set({ allowed: true, can_delegate: false, is_platform_operator: true });
    response = new Subject();
    read.mockReset().mockReturnValue(response);
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session } },
      { provide: OperationsAccessService, useValue: { access } },
      { provide: MeasurementDashboardService, useValue: { runway: 'prod', read } },
    ] }).overrideComponent(MeasurementDashboardPage, { set: { imports: [], template: '' } });
  });
  it('allows Optimization alone and clears results when only CRM remains', () => {
    const staff = { allowed: true, can_delegate: false, is_platform_operator: false };
    access.set({ ...staff, allowed_operations_modules: ['Optimization'] });
    const fixture = TestBed.createComponent(MeasurementDashboardPage);
    fixture.detectChanges();
    const page = fixture.componentInstance;
    page.load();
    response.next({ schema_version: 1 } as MeasurementDashboard);
    expect(page.report()).not.toBeNull();
    access.set({ ...staff, allowed_operations_modules: ['CRM'] });
    fixture.detectChanges();
    expect(page.report()).toBeNull();
    page.load();
    expect(read).toHaveBeenCalledOnce();
  });
  it('does not read until requested', () => {
    const fixture = TestBed.createComponent(MeasurementDashboardPage); fixture.detectChanges();
    expect(read).not.toHaveBeenCalled();
    fixture.componentInstance.load();
    expect(read).toHaveBeenCalledOnce();
    expect(read.mock.calls[0][0]).not.toHaveProperty('runway');
  });
  it('cancels and clears when organization changes', () => {
    const fixture = TestBed.createComponent(MeasurementDashboardPage); fixture.detectChanges();
    const page = fixture.componentInstance; page.load(); page.chooseOrganization('other');
    response.next({ schema_version: 1 } as MeasurementDashboard);
    expect(page.report()).toBeNull(); expect(page.busy()).toBe(false);
  });
  it('clears a loaded report and blocks reload on revocation', () => {
    const fixture = TestBed.createComponent(MeasurementDashboardPage); fixture.detectChanges();
    const page = fixture.componentInstance; page.load();
    response.next({ schema_version: 1 } as MeasurementDashboard);
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false }); fixture.detectChanges();
    expect(page.report()).toBeNull(); page.load(); expect(read).toHaveBeenCalledOnce();
  });
  it('clears data on account switch even if both accounts are authorized', () => {
    const fixture = TestBed.createComponent(MeasurementDashboardPage); fixture.detectChanges();
    const page = fixture.componentInstance; page.load();
    session.set({ accountId: 'other' }); fixture.detectChanges();
    response.next({ schema_version: 1 } as MeasurementDashboard);
    expect(page.report()).toBeNull();
  });
  it('does not retain prior totals after an API failure', () => {
    const fixture = TestBed.createComponent(MeasurementDashboardPage); fixture.detectChanges();
    const page = fixture.componentInstance; page.load(); response.error(new Error('scan limit'));
    expect(page.report()).toBeNull(); expect(page.error()).toContain('No partial totals');
  });
});
