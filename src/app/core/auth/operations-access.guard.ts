import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OperationsAccessService } from './operations-access.service';

import { routeAllowed } from './operations-modules';

export const operationsAccessGuard: CanActivateFn = async route => {
  const service = inject(OperationsAccessService);
  const router = inject(Router);
  await service.refresh();
  return routeAllowed(service.access(), route?.data?.['operationsModules'])
    || router.createUrlTree(['/dashboard'], { queryParams: { operationsDenied: 1 } });
};
