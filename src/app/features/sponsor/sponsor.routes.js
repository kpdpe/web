export const routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./sponsor.component').then((m) => m.SponsorComponent),
        title: 'Sponsor | GiveAnywhere',
    },
    {
        path: ':ownerId/:campaignId',
        loadComponent: () => import('./sponsor.component').then((m) => m.SponsorComponent),
        title: 'Sponsor | GiveAnywhere',
    },
];
