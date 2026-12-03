import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { OperationsAccess, OperationsAccessService } from '../../core/auth/operations-access.service';
import { platformGrowthGuard } from './platform-growth.guard';
import { routes } from './growth.routes';
import { authGuard } from '../../core/auth/auth.guard';

describe('Platform Growth authorization', () => {
  const denied: OperationsAccess = { allowed: false, can_delegate: false, is_platform_operator: false, organization_id: '' };
  const access = signal(denied);
  const refresh = vi.fn();
  beforeEach(() => {
    access.set(denied);
    refresh.mockReset().mockResolvedValue(denied);
    TestBed.configureTestingModule({ providers: [provideRouter([]),
      { provide: OperationsAccessService, useValue: { access, refresh } },
    ] });
  });
  function guard() {
    return TestBed.runInInjectionContext(() => platformGrowthGuard({} as never, {} as never)) as Promise<boolean | UrlTree>;
  }
  it.each([
    ['ordinary organization', denied, false],
    ['individual', denied, false],
    ['ordinary nonprofit staff', { ...denied, allowed: true }, false],
    ['disabled platform designation', { ...denied, can_delegate: true }, false],
    ['designated platform account', { ...denied, allowed: true, can_delegate: true }, true],
    ['explicit platform operator', { ...denied, allowed: true, is_platform_operator: true }, true],
  ])('checks the server designation for %s', async (_persona, grant, expected) => {
    refresh.mockImplementation(async () => { access.set(grant); return grant; });
    const result = await guard();
    expect(refresh).toHaveBeenCalledOnce();
    if (expected) expect(result).toBe(true);
    else expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/dashboard');
  });
  it('does not accept a grant returned for a previous session', async () => {
    refresh.mockResolvedValue({ ...denied, allowed: true, is_platform_operator: true });
    expect(await guard()).toBeInstanceOf(UrlTree);
  });
  it('requires login and platform designation for direct Marketing navigation', () => {
    expect(routes.find(route => route.path === 'marketing')?.canActivate).toEqual([authGuard, platformGrowthGuard]);
  });
});
