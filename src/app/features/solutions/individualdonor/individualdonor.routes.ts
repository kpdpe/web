import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'individualsolution',
    loadComponent: () =>
      import('./newui-individual-solution/newui-individual-solution.component').then(
        (component) => component.NewuiIndividualSolutionComponent,
      ),
  },
];
