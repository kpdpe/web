import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'backoffice',
    loadChildren: () => import('./backoffice/backoffice.routes').then((module) => module.routes),
  },
  {
    path: 'revenuechannel',
    loadChildren: () =>
      import('./revenuechannel/revenuechannel.routes').then((module) => module.routes),
  },
  {
    path: 'donationandpromotion',
    loadChildren: () =>
      import('./donationandpromotion/donationandpromotion.routes').then((module) => module.routes),
  },
];
