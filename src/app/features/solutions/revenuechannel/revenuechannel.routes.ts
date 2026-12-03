import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'storecreate',
    loadComponent: () =>
      import('./newui-storecreate/newui-storecreate.component').then(
        (component) => component.NewuiStorecreateComponent,
      ),
  },
  {
    path: 'eventcreate',
    loadComponent: () =>
      import('./newui-eventcreate/newui-eventcreate.component').then(
        (component) => component.NewuiEventcreateComponent,
      ),
  },
  {
    path: 'classcreate',
    loadComponent: () =>
      import('./newui-class/newui-class.component').then(
        (component) => component.NewuiClassComponent,
      ),
  },
  {
    path: 'rafflecreate',
    loadComponent: () =>
      import('./newui-rafflecreate/newui-rafflecreate.component').then(
        (component) => component.NewuiRafflecreateComponent,
      ),
  },
  {
    path: 'auctioncreate',
    loadComponent: () =>
      import('./newui-auctioncreate/newui-auctioncreate.component').then(
        (component) => component.NewuiAuctioncreateComponent,
      ),
  },
];
