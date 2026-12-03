import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../platform/platform.page').then((component) => component.PlatformPage),
    title: 'Platform | GiveAnywhere',
  },
  {
    path: 'donationpages',
    loadChildren: () =>
      import('./donationpages/donationpages.routes').then((module) => module.routes),
  },
  {
    path: 'individualdonor',
    loadChildren: () =>
      import('./individualdonor/individualdonor.routes').then((module) => module.routes),
  },
  {
    path: 'revenuechannel',
    loadChildren: () =>
      import('./revenuechannel/revenuechannel.routes').then((module) => module.routes),
  },
  {
    path: 'backoffice',
    loadChildren: () => import('./backoffice/backoffice.routes').then((module) => module.routes),
  },
];
