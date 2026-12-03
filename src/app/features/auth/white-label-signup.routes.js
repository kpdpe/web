// Same source entry layout; route data preserves the recurring/pledge distinction.
export const routes = [
    {
        path: '',
        loadComponent: () => import('./white-label-signup.component').then((module) => module.WhiteLabelSignupComponent),
    },
    {
        path: ':name',
        loadComponent: () => import('./white-label-signup.component').then((module) => module.WhiteLabelSignupComponent),
    },
];
