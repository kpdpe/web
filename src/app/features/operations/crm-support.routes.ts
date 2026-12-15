import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { routes as crmRoutes } from '../crm/crm.routes';
import { CrmSupportEditorPage } from './crm-support-editor.page';

// CRM owns the screens and route parameters; Operations owns the support boundary.
export const crmSupportRoutes: Routes = [
  { path: 'crm', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./crm-support.page').then(m => m.CrmSupportPage), title: 'CRM | GiveAnywhere' },
  {
    path: 'crm/:organizationId', pathMatch: 'full',
    redirectTo: ({ params }) => '/operations/crm?view=overview&organization=' + encodeURIComponent(params['organizationId']),
  },
  ...[...crmRoutes.filter(route => route.path && route.path !== 'sms/create' && (!route.path.includes('social') || route.path === 'socialplatforms')), {
    path: 'activity', loadComponent: () => import('./crm-support-activity.component').then(m => m.CrmSupportActivityComponent),
  }].map(route => route.redirectTo ? {
    ...route, path: 'crm/:organizationId/' + route.path,
    redirectTo: ({ params }: { params: Record<string, string> }) => '/operations/crm/' + params['organizationId'] + '/sms',
  } : {
    path: 'crm/:organizationId' + (route.path ? '/' + route.path : ''),
    canActivate: [authGuard, platformGrowthGuard],
    canDeactivate: [(component: CrmSupportEditorPage) => component.canLeave()],
    loadComponent: () => import('./crm-support-editor.page').then(m => m.CrmSupportEditorPage),
    data: { ...route.data, supportComponent: route.loadComponent },
    title: 'Organization CRM | GiveAnywhere',
  }),
];
