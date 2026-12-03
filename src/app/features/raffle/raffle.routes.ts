import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: 'sponsorshippackages',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../../shared/sponsorship/sponsorship-packages-page/sponsorship-packages.page')
        .then(m => m.SponsorshipPackagesPage),
    title: 'Raffle Sponsorship Packages | GiveAnywhere',
  },
  {
    path: 'sponsorshippackages/add',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../../shared/sponsorship/sponsorship-packages-page/sponsorship-packages.page')
        .then(m => m.SponsorshipPackagesPage),
    title: 'Add Raffle Sponsorship Package | GiveAnywhere',
  },
  {
    path: 'sponsorshippackages/edit/:package_id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../../shared/sponsorship/sponsorship-packages-page/sponsorship-packages.page')
        .then(m => m.SponsorshipPackagesPage),
    title: 'Edit Raffle Sponsorship Package | GiveAnywhere',
  },
  {
    path: 'packages', canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then(m => m.RaffleManagementPage),
    title: 'Raffle Packages | GiveAnywhere', data: { raffleTab: 'packages' },
  },
  {
    path: 'packageorders', canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then(m => m.RaffleManagementPage),
    title: 'Raffle Package Orders | GiveAnywhere', data: { raffleTab: 'packageorders' },
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then((m) => m.RaffleManagementPage),
    title: 'Raffle Management | GiveAnywhere',
  },
  {
    path: 'add',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-edit.page').then((m) => m.RaffleEditPage),
    title: 'Add Raffle | GiveAnywhere',
  },
  {
    path: 'edit/:raffleid',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-edit.page').then((m) => m.RaffleEditPage),
    title: 'Edit Raffle | GiveAnywhere',
  },
  {
    path: ':raffleid/prizes',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then((m) => m.RaffleManagementPage),
    title: 'Raffle Prizes | GiveAnywhere',
    data: { raffleTab: 'prizes' },
  },
  {
    path: ':raffleid/prizes/add',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-prize-edit.page').then((m) => m.RafflePrizeEditPage),
    title: 'Add Raffle Prize | GiveAnywhere',
  },
  {
    path: ':raffleid/prizes/edit/:raffleprizeid',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-prize-edit.page').then((m) => m.RafflePrizeEditPage),
    title: 'Edit Raffle Prize | GiveAnywhere',
  },
  {
    path: 'drawing/:raffleid',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then((m) => m.RaffleManagementPage),
    title: 'Raffle Drawing | GiveAnywhere',
    data: { raffleTab: 'drawing' },
  },
  {
    path: 'winners/:raffleid',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then((m) => m.RaffleManagementPage),
    title: 'Raffle Winners | GiveAnywhere',
    data: { raffleTab: 'winners' },
  },
  {
    path: 'winners/:raffleid/detail/:drawingid',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-winner-detail.page').then((m) => m.RaffleWinnerDetailPage),
    title: 'Raffle Winner Details | GiveAnywhere',
  },
  {
    path: 'promocodes',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then((m) => m.RaffleManagementPage),
    title: 'Raffle Promo Codes | GiveAnywhere',
    data: { raffleTab: 'promocodes' },
  },
  {
    path: 'promocodes/add',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-promo-code-edit.page').then((m) => m.RafflePromoCodeEditPage),
    title: 'Add Raffle Promo Code | GiveAnywhere',
  },
  {
    path: 'promocodes/edit/:promo_code_id',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-promo-code-edit.page').then((m) => m.RafflePromoCodeEditPage),
    title: 'Edit Raffle Promo Code | GiveAnywhere',
  },
  {
    path: 'orders',
    canActivate: [authGuard],
    loadComponent: () => import('./raffle-management.page').then((m) => m.RaffleManagementPage),
    title: 'Raffle Orders | GiveAnywhere',
    data: { raffleTab: 'orders' },
  },
];
