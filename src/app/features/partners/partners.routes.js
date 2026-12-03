// Public pages owned by partners; app.routes.ts mounts this array at /partners.
export const routes = [
    {
        path: '',
        loadComponent: () => import('./partners.page').then((m) => m.PartnersPage),
        title: 'Partners | GiveAnywhere',
    },
    {
        path: 'partnership-program',
        loadComponent: () => import('./partnership-program.component').then((m) => m.PartnershipProgramComponent),
        title: 'Partnership Programs | GiveAnywhere',
    },
    {
        path: 'whypartner',
        loadComponent: () => import('./whypartner.component').then((m) => m.WhypartnerComponent),
        title: 'Why Partner | GiveAnywhere',
    },
    {
        path: 'become-partner',
        loadComponent: () => import('./become-partner.component').then((m) => m.BecomePartnerComponent),
        title: 'Become a Partner | GiveAnywhere',
    },
    {
        path: ':slug',
        loadComponent: () => import('./partners.page').then((m) => m.PartnersPage),
        title: 'Partners | GiveAnywhere',
    },
];
