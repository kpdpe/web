import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./revenue-channels-features-page/revenue-channels-features-page.component').then(
        (component) => component.RevenueChannelsFeaturesPageComponent,
      ),
  },
  {
    path: 'donationstore',
    loadComponent: () =>
      import('./newui-donationstore/newui-donationstore.component').then(
        (component) => component.NewuiDonationstoreComponent,
      ),
  },
  {
    path: 'raffles',
    loadComponent: () =>
      import('./newui-raffle/newui-raffle.component').then(
        (component) => component.NewuiRaffleComponent,
      ),
  },
  {
    path: 'auctions',
    loadComponent: () =>
      import('./newui-auction/newui-auction.component').then(
        (component) => component.NewuiAuctionComponent,
      ),
  },
  {
    path: 'events',
    loadComponent: () =>
      import('./newui-event/newui-event.component').then(
        (component) => component.NewuiEventComponent,
      ),
  },
  {
    path: 'class',
    loadComponent: () =>
      import('./newui-class/newui-class.component').then(
        (component) => component.NewuiClassComponent,
      ),
  },
];
