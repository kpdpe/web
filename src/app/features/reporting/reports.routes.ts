import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
    title: 'Reporting Overview | GiveAnywhere',
    data: { reportTab: 'overview' },
  },
  {
    path: 'campaignsummary',
    canActivate: [authGuard],
    loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
    title: 'Campaign Performance | GiveAnywhere',
    data: { reportTab: 'campaignsummary' },
  },
  {
    path: 'donorsummary',
    canActivate: [authGuard],
    loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
    title: 'Donor Activity | GiveAnywhere',
    data: { reportTab: 'donorsummary' },
  },
  {
    path: 'newdonorlist',
    canActivate: [authGuard],
    loadComponent: () => import('./reporting.page').then((m) => m.ReportingPage),
    title: 'Donor Acquisition | GiveAnywhere',
    data: { reportTab: 'newdonorlist' },
  },
];
