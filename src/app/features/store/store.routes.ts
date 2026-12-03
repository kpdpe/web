import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Management | GiveAnywhere',
  },
  {
    path: 'add',
    canActivate: [authGuard],
    loadComponent: () => import('./store-edit.page').then((m) => m.StoreEditPage),
    title: 'Add Store | GiveAnywhere',
  },
  {
    path: 'edit/:storeid',
    canActivate: [authGuard],
    loadComponent: () => import('./store-edit.page').then((m) => m.StoreEditPage),
    title: 'Edit Store | GiveAnywhere',
  },
  {
    path: 'items',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Items | GiveAnywhere',
    data: { storeTab: 'items' },
  },
  {
    path: 'items/:storeid',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Items | GiveAnywhere',
    data: { storeTab: 'items' },
  },
  {
    path: ':storeid/item/add',
    canDeactivate: [(component: import('./store-item-edit.page').StoreItemEditPage) => component.canLeave()],
    canActivate: [authGuard],
    loadComponent: () => import('./store-item-edit.page').then((m) => m.StoreItemEditPage),
    title: 'Add Store Item | GiveAnywhere',
  },
  {
    path: ':storeid/item/edit/:storeitemid',
    canDeactivate: [(component: import('./store-item-edit.page').StoreItemEditPage) => component.canLeave()],
    canActivate: [authGuard],
    loadComponent: () => import('./store-item-edit.page').then((m) => m.StoreItemEditPage),
    title: 'Edit Store Item | GiveAnywhere',
  },
  {
    path: 'inventory',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Inventory | GiveAnywhere',
    data: { storeTab: 'inventory' },
  },
  {
    path: 'inventory/:storeid',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Inventory | GiveAnywhere',
    data: { storeTab: 'inventory' },
  },
  {
    path: 'attributes',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Attributes | GiveAnywhere',
    data: { storeTab: 'attributes' },
  },
  {
    path: 'attributes/add',
    canActivate: [authGuard],
    loadComponent: () => import('./store-attribute-edit.page').then((m) => m.StoreAttributeEditPage),
    title: 'Add Store Attribute | GiveAnywhere',
  },
  {
    path: 'attributes/edit/:attributeid',
    canActivate: [authGuard],
    loadComponent: () => import('./store-attribute-edit.page').then((m) => m.StoreAttributeEditPage),
    title: 'Edit Store Attribute | GiveAnywhere',
  },
  {
    path: 'promocodes',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Promo Codes | GiveAnywhere',
    data: { storeTab: 'promocodes' },
  },
  {
    path: 'promocodes/add',
    canActivate: [authGuard],
    loadComponent: () => import('./store-promo-code-edit.page').then((m) => m.StorePromoCodeEditPage),
    title: 'Add Store Promo Code | GiveAnywhere',
  },
  {
    path: 'promocodes/edit/:promo_code_id',
    canActivate: [authGuard],
    loadComponent: () => import('./store-promo-code-edit.page').then((m) => m.StorePromoCodeEditPage),
    title: 'Edit Store Promo Code | GiveAnywhere',
  },
  {
    path: 'orders',
    canActivate: [authGuard],
    loadComponent: () => import('./store-management.page').then((m) => m.StoreManagementPage),
    title: 'Store Orders | GiveAnywhere',
    data: { storeTab: 'orders' },
  },
  {
    path: 'orderedit/:orderid',
    canActivate: [authGuard],
    loadComponent: () => import('./store-order-edit.page').then((m) => m.StoreOrderEditPage),
    title: 'Edit Store Order | GiveAnywhere',
  },
];
