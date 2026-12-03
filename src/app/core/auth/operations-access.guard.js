import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { OperationsAccessService } from './operations-access.service';
export const operationsAccessGuard = async () => {
    const access = inject(OperationsAccessService);
    const router = inject(Router);
    return (await access.refresh()).allowed || router.createUrlTree(['/dashboard']);
};
