import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { authGuard, organizationAuthGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: ({ queryParams, fragment }) => inject(Router).createUrlTree(['/account/profile'], { queryParams, fragment: fragment ?? undefined }),
    },
    {
        path: 'profile',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'My Profile | GiveAnywhere',
        data: { accountTab: 'profile' },
    },
    {
        path: 'organizationprofile',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'Organization Profile | GiveAnywhere',
        data: { accountTab: 'organization' },
    },
    {
        path: 'changepassword',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'Account Security | GiveAnywhere',
        data: { accountTab: 'security' },
    },
    {
        path: 'messages',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'Messages | GiveAnywhere',
        data: { accountTab: 'messages' },
    },
    {
        path: 'referrals',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'Referrals | GiveAnywhere',
        data: { accountTab: 'referrals' },
    },
    {
        path: 'bankingactivities',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'Payment Activities | GiveAnywhere',
        data: { accountTab: 'banking' },
    },
    {
        path: 'subscription',
        canActivate: [authGuard],
        loadComponent: () => import('./my-account.page').then((m) => m.MyAccountPage),
        title: 'Subscription | GiveAnywhere',
        data: { accountTab: 'subscription' },
    },
    {
        path: 'socialplatforms',
        redirectTo: ({ queryParams, fragment }) => inject(Router).createUrlTree(['/crm/socialplatforms'], { queryParams, fragment: fragment ?? undefined }), pathMatch: 'full',
    },
    {
        path: 'socialplatforms/callback',
        canActivate: [authGuard, organizationAuthGuard],
        loadComponent: () => import('../crm/social-callback.component').then(m => m.SocialCallbackComponent),
        data: { channel: 'social', callback: true },
    },
];
