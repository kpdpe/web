import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthSessionService } from './auth-session.service';
import { canManageStaff } from './staff-management-access';

export const staffManagementGuard: CanActivateFn = () => canManageStaff(inject(AuthSessionService).session()) || inject(Router).createUrlTree(['/dashboard']);
