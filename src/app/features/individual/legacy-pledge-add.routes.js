import { individualAuthGuard } from '../../core/auth/auth.guard';
export const routes = [
    {
        path: '',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then(m => m.IndividualGivingSetupComponent),
        title: 'Pledge Donation | GiveAnywhere',
    },
    {
        path: 'add',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./legacy-pledge-link.component').then(m => m.LegacyPledgeLinkComponent),
        title: 'Choose Your Pledge | GiveAnywhere',
    },
];
