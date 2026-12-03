import { individualAuthGuard } from '../../core/auth/auth.guard';
// These source URLs lack donor/contact identifiers. Never reinterpret a scheduled
// payment ID as a pledge ID; let the individual choose an API-backed pledge.
export const routes = [
    {
        path: '',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then(m => m.IndividualGivingSetupComponent),
        title: 'New Pledge Donation | GiveAnywhere',
    },
    {
        path: 'individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./legacy-pledge-link.component').then(m => m.LegacyPledgeLinkComponent),
        title: 'Choose Your Pledge | GiveAnywhere',
    },
    {
        path: 'individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId/edit',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./legacy-pledge-link.component').then(m => m.LegacyPledgeLinkComponent),
        title: 'Choose Your Pledge | GiveAnywhere',
    },
    {
        path: 'newindividualaddnewpledgedonation',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./legacy-pledge-link.component').then(m => m.LegacyPledgeLinkComponent),
        title: 'Choose Your Pledge | GiveAnywhere',
    },
];
