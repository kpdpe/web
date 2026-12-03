import { individualAuthGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: 'recuringsetup/:campaignId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.IndividualGivingSetupComponent),
        title: 'Recurring Donation Setup | GiveAnywhere',
    },
    {
        path: 'recuringsetup/:campaignId/:schedulePaymentId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.IndividualGivingSetupComponent),
        title: 'Recurring Donation Setup | GiveAnywhere',
    },
    {
        path: 'pledgedonation/:campaignId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.IndividualGivingSetupComponent),
        title: 'Pledge Donation Setup | GiveAnywhere',
    },
    {
        path: 'pledgedonation/:campaignId/:schedulePaymentId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-pledge-give-setup.component').then((m) => m.IndividualPledgeGiveSetupComponent),
        title: 'Edit Pledge Donation | GiveAnywhere',
    },
];
