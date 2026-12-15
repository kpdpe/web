import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

// Match the Platform Account designation used by the Management Console.
import { routeAllowed } from '../../core/auth/operations-modules';

export const platformGrowthGuard: CanActivateFn = async route => {
  const service = inject(OperationsAccessService);
  const router = inject(Router);
  await service.refresh();
  if (route?.data?.['channelCreate'] && !service.access().is_platform_operator)
    return router.createUrlTree(['/dashboard'], { queryParams: { operationsDenied: 1 } });
  return routeAllowed(service.access(), route?.data?.['operationsModules'])
    || router.createUrlTree(['/dashboard'], { queryParams: { operationsDenied: 1 } });
};
