import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'crmsolution',
    loadComponent: () =>
      import('./newui-crmsolution/newui-crmsolution.component').then(
        (component) => component.NewuiCrmsolutionComponent,
      ),
  },
  {
    path: 'usingreport',
    loadComponent: () =>
      import('./newui-usingreport/newui-usingreport.component').then(
        (component) => component.NewuiUsingreportComponent,
      ),
  },
  {
    path: 'orgaccountfeatures',
    loadComponent: () =>
      import('./newui-orgaccountfeatures/newui-orgaccountfeatures.component').then(
        (component) => component.NewuiOrgaccountfeaturesComponent,
      ),
  },
  {
    path: 'download',
    loadComponent: () =>
      import('./newui-download/newui-download.component').then(
        (component) => component.NewuiDownloadComponent,
      ),
  },
];
