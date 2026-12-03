import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./marketing.page').then((m) => m.MarketingPage),
    title: 'Marketing | GiveAnywhere',
  },
];
