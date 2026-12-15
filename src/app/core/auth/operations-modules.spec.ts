import { moduleIds, modulesForPath, permits, routeAllowed } from './operations-modules';
import { routes } from '../../features/operations/operations.routes';

describe('Operations module access', () => {
  const staff = {allowed: true, can_delegate: false, is_platform_operator: false, organization_id: 'org'};
  it('isolates each business module and never delegates the staff or reporting routes', () => {
    expect(moduleIds.length).toBe(19);
    for (const id of moduleIds) {
      const access = {...staff, allowed_operations_modules: [id]};
      expect(moduleIds.filter(other => permits(access, other))).toEqual([id]);
      expect(routeAllowed(access, modulesForPath('staff'))).toBe(false);
      expect(routeAllowed(access, modulesForPath(''))).toBe(false);
      expect(permits({...access, allowed:false}, id)).toBe(false);
    }
  });
  it('denies missing assignments and unknown routes', () => {
    expect(permits(staff, 'Campaigns')).toBe(false);
    expect(routeAllowed(staff, modulesForPath('future'))).toBe(false);
    expect(permits({...staff, can_delegate:true}, 'Campaigns')).toBe(true);
  });
  it('classifies all existing child routes', () => {
    for (const route of routes) {
      if (route.redirectTo || !route.path || route.path.startsWith('staff')) continue;
      expect(route.data?.['operationsModules']?.length).toBeGreaterThan(0);
    }
  });
});
