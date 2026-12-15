import { marketingModules, referralModules } from '../../core/auth/operations-modules';
import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from './platform-growth.guard';

export const routes: Routes = [
  {
    path: 'optimization',
    loadChildren: () => import('./optimization/optimization.routes').then(module => module.routes),
  },
  {
    path: 'referrals', data: { operationsModules: referralModules },
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('./referrals.page').then(module => module.PlatformReferralsPage),
    title: 'Referrals | GiveAnywhere',
  },
  {
    path: 'marketing', data: { operationsModules: marketingModules },
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('./marketing.page').then(module => module.PlatformMarketingPage),
    title: 'Marketing | GiveAnywhere',
  },
];
