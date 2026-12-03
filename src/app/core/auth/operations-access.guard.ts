import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OperationsAccessService } from './operations-access.service';

export const operationsAccessGuard: CanActivateFn = async () => {
  const access = inject(OperationsAccessService);
  const router = inject(Router);
  return (await access.refresh()).allowed || router.createUrlTree(['/dashboard']);
};
