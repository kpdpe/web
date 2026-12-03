import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./community.page').then((m) => m.CommunityPage),
    title: 'Community | GiveAnywhere',
  },
  {
    path: 'accept',
    loadComponent: () => import('./community-accept.page').then((m) => m.CommunityAcceptPage),
    title: 'Accept Community Invitation | GiveAnywhere',
  },
];
