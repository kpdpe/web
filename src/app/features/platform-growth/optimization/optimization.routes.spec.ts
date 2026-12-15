import { describe, expect, it } from 'vitest';
import { routes } from './optimization.routes';
import { routes as growthRoutes } from '../growth.routes';
import { authGuard } from '../../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth.guard';

describe('Growth Optimization route boundary', () => {
  it('adds the module without removing Marketing or Referrals', () => {
    expect(growthRoutes.map(route => route.path)).toEqual(expect.arrayContaining(['optimization', 'marketing', 'referrals']));
  });
  it('requires authentication and Platform Account access', () => {
    expect(routes[0].canActivate).toEqual([authGuard, platformGrowthGuard]);
    expect(routes[0].data?.['operationsModules']).toEqual(['Optimization']);
    expect(routes[0].path).toBe('');
  });
});
