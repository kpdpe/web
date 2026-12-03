import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

// Match the Platform Account designation used by the Management Console.
export const platformGrowthGuard: CanActivateFn = async () => {
  const operations = inject(OperationsAccessService);
  const router = inject(Router);
  await operations.refresh();
  // Read the current-session result, never a grant returned for a previous account.
  const access = operations.access();
  return (access.allowed && (access.can_delegate || access.is_platform_operator))
    || router.createUrlTree(['/dashboard']);
};
