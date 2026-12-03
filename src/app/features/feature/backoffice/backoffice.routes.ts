import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./back-office-features-page/back-office-features-page.component').then(
        (component) => component.BackOfficeFeaturesPageComponent,
      ),
  },
  {
    path: 'realtime',
    loadComponent: () =>
      import('./newui-nearrealtime/newui-nearrealtime.component').then(
        (component) => component.NewuiNearrealtimeComponent,
      ),
  },
  {
    path: 'crm',
    loadComponent: () =>
      import('./newui-crm/newui-crm.component').then((component) => component.NewuiCrmComponent),
  },
  {
    path: 'staff-member-management',
    loadComponent: () =>
      import('./newui-staff-member/newui-staff-member.component').then(
        (component) => component.NewuiStaffMemberComponent,
      ),
  },
];
