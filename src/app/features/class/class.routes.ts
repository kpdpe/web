import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Management | GiveAnywhere',
    data: { classTab: 'classes' },
  },
  {
    path: 'add',
    canActivate: [authGuard],
    loadComponent: () => import('./class-edit.page').then((m) => m.ClassEditPage),
    title: 'Add Class | GiveAnywhere',
  },
  {
    path: 'edit/:classid',
    canActivate: [authGuard],
    loadComponent: () => import('./class-edit.page').then((m) => m.ClassEditPage),
    title: 'Edit Class | GiveAnywhere',
  },
  {
    path: 'enrollment',
    canActivate: [authGuard],
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Enrollment | GiveAnywhere',
    data: { classTab: 'enrollment' },
  },
  {
    path: 'attendees/:classid',
    canActivate: [authGuard],
    loadComponent: () => import('./class-attendees.page').then((m) => m.ClassAttendeesPage),
    title: 'Class Attendees | GiveAnywhere',
  },
  {
    path: 'orders',
    canActivate: [authGuard],
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Orders | GiveAnywhere',
    data: { classTab: 'orders' },
  },
  {
    path: 'orderedit/:orderid',
    canActivate: [authGuard],
    loadComponent: () => import('./class-order-edit.page').then((m) => m.ClassOrderEditPage),
    title: 'Edit Class Order | GiveAnywhere',
  },
  {
    path: 'promocodes',
    canActivate: [authGuard],
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Promo Codes | GiveAnywhere',
    data: { classTab: 'promocodes' },
  },
  {
    path: 'promocodes/add',
    canActivate: [authGuard],
    loadComponent: () => import('./class-promo-code-edit.page').then((m) => m.ClassPromoCodeEditPage),
    title: 'Add Class Promo Code | GiveAnywhere',
  },
  {
    path: 'promocodes/edit/:promo_code_id',
    canActivate: [authGuard],
    loadComponent: () => import('./class-promo-code-edit.page').then((m) => m.ClassPromoCodeEditPage),
    title: 'Edit Class Promo Code | GiveAnywhere',
  },
  {
    path: 'transportation-service',
    canActivate: [authGuard],
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Transportation Service | GiveAnywhere',
    data: { classTab: 'transportation' },
  },
  {
    path: 'transportation-service/add',
    canActivate: [authGuard],
    loadComponent: () => import('./class-service-provider-edit.page').then((m) => m.ClassServiceProviderEditPage),
    title: 'Add Class Service Provider | GiveAnywhere',
  },
  {
    path: 'transportation-service/edit/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./class-service-provider-edit.page').then((m) => m.ClassServiceProviderEditPage),
    title: 'Edit Class Service Provider | GiveAnywhere',
  },
  {
    path: 'scheduled-pickups',
    canActivate: [authGuard],
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Scheduled Pickups | GiveAnywhere',
    data: { classTab: 'scheduledpickups' },
  },
  {
    path: 'scheduled-pickups/:organizationid/:classid/:sessionid',
    loadComponent: () => import('./class-management.page').then((m) => m.ClassManagementPage),
    title: 'Class Scheduled Pickups | GiveAnywhere',
    data: { classTab: 'scheduledpickups' },
  },
  {
    path: 'scheduled-pickups/details/:classid/:sessionid/:pickupid',
    canActivate: [authGuard],
    loadComponent: () => import('./class-pickup-detail.page').then((m) => m.ClassPickupDetailPage),
    title: 'Class Scheduled Pickup Details | GiveAnywhere',
  },
  {
    path: 'scheduled-pickups/details/:organizationid/:classid/:sessionid/:pickupid',
    loadComponent: () => import('./class-pickup-detail.page').then((m) => m.ClassPickupDetailPage),
    title: 'Class Scheduled Pickup Details | GiveAnywhere',
  },
];
