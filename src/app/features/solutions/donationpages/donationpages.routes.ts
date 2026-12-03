import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'campaignscreate',
    loadComponent: () =>
      import('./newui-campaignscreate/newui-campaignscreate.component').then(
        (component) => component.NewuiCampaignscreateComponent,
      ),
  },
  {
    path: 'homepagesolution',
    loadComponent: () =>
      import('./newui-homepage-solution/newui-homepage-solution.component').then(
        (component) => component.NewuiHomepageSolutionComponent,
      ),
  },
];
