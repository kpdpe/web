import { authGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: '',
        canActivate: [authGuard],
        loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
        title: 'Reporting | GiveAnywhere',
        data: { reportTab: 'overview' },
    },
    {
        path: 'campaignsummary',
        canActivate: [authGuard],
        loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
        title: 'Campaign Summary | GiveAnywhere',
        data: { reportTab: 'campaignsummary' },
    },
    {
        path: 'donorsummary',
        canActivate: [authGuard],
        loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
        title: 'Donor Summary | GiveAnywhere',
        data: { reportTab: 'donorsummary' },
    },
    {
        path: 'newdonorlist',
        canActivate: [authGuard],
        loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
        title: 'New Donor List | GiveAnywhere',
        data: { reportTab: 'newdonorlist' },
    },
];
