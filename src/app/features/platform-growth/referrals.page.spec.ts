vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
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
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { PlatformReferralsPage } from './referrals.page';
import { routes } from './growth.routes';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from './platform-growth.guard';

describe('Platform Referrals landing', () => {
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
  beforeEach(async () => {
    access.set({ allowed: true, can_delegate: true, is_platform_operator: false });
    await TestBed.configureTestingModule({ imports: [PlatformReferralsPage], providers: [
      provideRouter([]), { provide: OperationsAccessService, useValue: { access } },
    ] }).overrideComponent(PlatformReferralsPage, { set: { imports: [RouterLink], schemas: [NO_ERRORS_SCHEMA] } }).compileComponents();
  });
  it('places the commission dashboard below Referral Program and defaults to programs', () => {
    const fixture = TestBed.createComponent(PlatformReferralsPage);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('aside button').length).toBe(2);
    expect(fixture.nativeElement.querySelector('aside').textContent).toContain('Growth');
    expect(fixture.nativeElement.querySelector('app-referral-program')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.platform-section-title-bar').textContent).toBe('Referral Program');
  });
  it('switches to the shared dashboard and returns through Manage Referral Programs', () => {
    const fixture = TestBed.createComponent(PlatformReferralsPage);
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('aside button');
    expect(buttons[0].textContent).toContain('Referral Program');
    expect(buttons[1].textContent).toContain('Referral Commission Dashboard');
    buttons[1].click();
    fixture.detectChanges();
    const dashboard = fixture.nativeElement.querySelector('app-commission-dashboard');
    expect(dashboard).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-referral-program')).toBeNull();
    expect(buttons[1].getAttribute('aria-current')).toBe('page');
    expect(fixture.nativeElement.querySelector('.platform-section-title-bar').textContent).toBe('Referral Commission Dashboard');
    dashboard.dispatchEvent(new Event('managePrograms'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-referral-program')).toBeTruthy();
    buttons[1].click();
    fixture.detectChanges();
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-commission-dashboard')).toBeNull();
  });
  it('hides referrals when the current account is no longer a platform account', () => {
    const fixture = TestBed.createComponent(PlatformReferralsPage);
    fixture.detectChanges();
    access.set({ allowed: true, can_delegate: false, is_platform_operator: false });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-referral-program')).toBeNull();
  });
  it('preserves the Referrals route guards', () => {
    expect(routes.find(route => route.path === 'referrals')?.canActivate).toEqual([authGuard, platformGrowthGuard]);

  });
});