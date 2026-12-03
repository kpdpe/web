import { authGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: '',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-list.page').then((m) => m.CampaignListPage),
        title: 'Campaign Management | GiveAnywhere',
    },
    {
        path: 'add',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Add Campaign | GiveAnywhere',
    },
    {
        path: 'edit/:campaignId',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Edit Campaign | GiveAnywhere',
    },
    {
        path: 'managecampaignupdates/:campaignId',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Campaign Updates | GiveAnywhere',
        data: { campaignTab: 'updates' },
    },
    {
        path: 'managecampaignupdates/:campaignId/add',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Add Campaign Update | GiveAnywhere',
        data: { campaignTab: 'updates', showUpdateForm: true },
    },
    {
        path: 'managecampaignupdates/:campaignId/edit/:updateId',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Edit Campaign Update | GiveAnywhere',
        data: { campaignTab: 'updates' },
    },
    {
        path: ':campaignId/setupintake',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Campaign Intake Setup | GiveAnywhere',
        data: { campaignTab: 'intake' },
    },
    {
        path: 'managecampaignupdates/:campaignId/setupintake',
        canActivate: [authGuard],
        loadComponent: () => import('./campaign-edit.page').then((m) => m.CampaignEditPage),
        title: 'Campaign Intake Setup | GiveAnywhere',
        data: { campaignTab: 'intake' },
    },
];
