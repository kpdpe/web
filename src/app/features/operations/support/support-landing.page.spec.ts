vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink } from '@angular/router';
import { OperationsAccessService } from '../../../core/auth/operations-access.service';
import { SupportLandingPage } from './support-landing.page';
import { routes } from '../operations.routes';
import { authGuard } from '../../../core/auth/auth.guard';
import { platformGrowthGuard } from '../../platform-growth/platform-growth.guard';

describe('Platform Operations Support landing', () => {
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
  beforeEach(() => {
    access.set({ allowed: true, can_delegate: true, is_platform_operator: false });
    TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: OperationsAccessService, useValue: { access } }] });
  });
  it('exposes five routed sections using the existing Support workspace', () => {
    const page = TestBed.runInInjectionContext(() => new SupportLandingPage());
    expect(page.tabs.map(tab => tab.key)).toEqual(['overview', 'platform', 'channel', 'all', 'reports']);
    expect(page.view()).toBe('overview');
    expect(page.allowed()).toBe(true);
  });
  it('revokes access when the current account is no longer a platform account', () => {
    const page = TestBed.runInInjectionContext(() => new SupportLandingPage());
    access.set({ allowed: true, can_delegate: false, is_platform_operator: false });
    expect(page.allowed()).toBe(false);
  });
  it('retains platform guards and the legacy support route', () => {
    expect(routes.find(route => route.path === 'support-center')?.canActivate).toEqual([authGuard, platformGrowthGuard]);
    expect(routes.find(route => route.path === 'support')?.data).toEqual({ operationsSupport: true });
  });
});
