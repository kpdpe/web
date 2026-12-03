import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {path: ':chatid/outreach', canActivate: [authGuard], loadComponent: () => import('./outreach-dashboard.component').then(m => m.OutreachDashboardComponent), title: 'Outreach Dashboard | GiveAnywhere'},
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./ai-assistant.page').then((m) => m.AiAssistantPage),
    title: 'AI Assistant | GiveAnywhere',
  },
  {
    path: ':chatid',
    canActivate: [authGuard],
    loadComponent: () => import('./ai-assistant.page').then((m) => m.AiAssistantPage),
    title: 'AI Assistant Conversation | GiveAnywhere',
  },
  {
    path: ':chatid/scheduled/:assetid/completed',
    canActivate: [authGuard],
    loadComponent: () => import('./ai-assistant.page').then((m) => m.AiAssistantPage),
    title: 'AI Assistant Outreach Performance | GiveAnywhere',
  },
];
