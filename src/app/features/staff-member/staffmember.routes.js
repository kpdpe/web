import { staffManagementGuard } from '../../core/auth/staff-management.guard';
import { authGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: '',
        canActivate: [authGuard, staffManagementGuard],
        loadComponent: () => import('./staff-member-management.page').then((m) => m.StaffMemberManagementPage),
        title: 'Staff Member Management | GiveAnywhere',
    },
    {
        path: 'add',
        canActivate: [authGuard, staffManagementGuard],
        loadComponent: () => import('./staff-member-edit.page').then((m) => m.StaffMemberEditPage),
        title: 'Add Staff Member | GiveAnywhere',
    },
    {
        path: 'edit/:staffid',
        canActivate: [authGuard, staffManagementGuard],
        loadComponent: () => import('./staff-member-edit.page').then((m) => m.StaffMemberEditPage),
        title: 'Edit Staff Member | GiveAnywhere',
    },
];
