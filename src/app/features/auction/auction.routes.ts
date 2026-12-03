import { Routes } from '@angular/router';
import { authGuard, organizationAuthGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: 'sponsorshippackages',
    canActivate: [authGuard, organizationAuthGuard],
    loadComponent: () =>
      import('../../shared/sponsorship/sponsorship-packages-page/sponsorship-packages.page')
        .then(m => m.SponsorshipPackagesPage),
    title: 'Auction Sponsorship Packages | GiveAnywhere',
  },
  {
    path: 'sponsorshippackages/add',
    canActivate: [authGuard, organizationAuthGuard],
    loadComponent: () =>
      import('../../shared/sponsorship/sponsorship-packages-page/sponsorship-packages.page')
        .then(m => m.SponsorshipPackagesPage),
    title: 'Add Auction Sponsorship Package | GiveAnywhere',
  },
  {
    path: 'sponsorshippackages/edit/:package_id',
    canActivate: [authGuard, organizationAuthGuard],
    loadComponent: () =>
      import('../../shared/sponsorship/sponsorship-packages-page/sponsorship-packages.page')
        .then(m => m.SponsorshipPackagesPage),
    title: 'Edit Auction Sponsorship Package | GiveAnywhere',
  },
  {
    path: 'packageorders',
    canActivate: [authGuard, organizationAuthGuard],
    loadComponent: () => import('./auction-management.page').then(m => m.AuctionManagementPage),
    title: 'Auction Package Orders | GiveAnywhere',
    data: { auctionTab: 'packageorders' },
  },
  {
    path: 'packages',
    canActivate: [authGuard, organizationAuthGuard],
    loadComponent: () => import('./auction-management.page').then(m => m.AuctionManagementPage),
    title: 'Auction Packages | GiveAnywhere',
    data: { auctionTab: 'packages' },
  },
  {
    path: 'auctionitem',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-management.page').then((m) => m.AuctionManagementPage),
    title: 'Choose an Auction | GiveAnywhere',
    data: { legacyItemLink: true },
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-management.page').then((m) => m.AuctionManagementPage),
    title: 'Auction Management | GiveAnywhere',
  },
  {
    path: 'add',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-edit.page').then((m) => m.AuctionEditPage),
    title: 'Add Auction | GiveAnywhere',
  },
  {
    path: 'edit/:auctionid',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-edit.page').then((m) => m.AuctionEditPage),
    title: 'Edit Auction | GiveAnywhere',
  },
  {
    path: ':auctionid/auctionitem',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-management.page').then((m) => m.AuctionManagementPage),
    title: 'Auction Items | GiveAnywhere',
    data: { auctionTab: 'items' },
  },
  {
    path: ':auctionid/auctionitem/add',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-item-edit.page').then((m) => m.AuctionItemEditPage),
    title: 'Add Auction Item | GiveAnywhere',
  },
  {
    path: ':auctionid/auctionitem/edit/:auctionitemid',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-item-edit.page').then((m) => m.AuctionItemEditPage),
    title: 'Edit Auction Item | GiveAnywhere',
  },
  {
    path: 'winners/:auctionid',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-management.page').then((m) => m.AuctionManagementPage),
    title: 'Auction Winners | GiveAnywhere',
    data: { auctionTab: 'winners' },
  },
  {
    path: ':auctionid/downloads',
    canActivate: [authGuard],
    loadComponent: () => import('./auction-management.page').then((m) => m.AuctionManagementPage),
    title: 'Auction Downloads | GiveAnywhere',
    data: { auctionTab: 'downloads' },
  },
];
