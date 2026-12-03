import { operationsAccessGuard } from '../../core/auth/operations-access.guard';
import { authGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: 'support',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
        data: { operationsSupport: true },
        title: 'Support | GiveAnywhere',
    },
    {
        path: 'marketing',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
        data: { platformMarketing: true },
        title: 'Marketing Emails | GiveAnywhere',
    },
    {
        path: 'resources',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
        data: { resourcePublishing: true },
        title: 'Resource Center Publishing | GiveAnywhere',
    },
    {
        path: '',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
        title: 'Operations | GiveAnywhere',
    },
    {
        path: 'add',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./referral-edit.page').then((m) => m.ReferralEditPage),
        title: 'Add Referral | GiveAnywhere',
    },
    {
        path: 'edit/:programId',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./referral-edit.page').then((m) => m.ReferralEditPage),
        title: 'Edit Referral | GiveAnywhere',
    },
    {
        path: 'spotlight/add',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./spotlight-edit.page').then((m) => m.SpotlightEditPage),
        title: 'Add Spotlight | GiveAnywhere',
    },
    {
        path: 'spotlight/edit/:spotlightId',
        canActivate: [authGuard, operationsAccessGuard],
        loadComponent: () => import('./spotlight-edit.page').then((m) => m.SpotlightEditPage),
        title: 'Edit Spotlight | GiveAnywhere',
    },
];
