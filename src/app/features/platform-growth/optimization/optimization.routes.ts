import { Routes } from '@angular/router';
import { authGuard } from '../../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth.guard';

export const routes: Routes = [{
  path: '',
  data: { operationsModules: ['Optimization'] },
  canActivate: [authGuard, platformGrowthGuard],
  loadComponent: () => import('./measurement-dashboard.page').then(module => module.MeasurementDashboardPage),
  title: 'Optimization Measurement | GiveAnywhere',
}];
