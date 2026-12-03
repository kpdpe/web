import { Routes } from '@angular/router';
import { authGuard, organizationAuthGuard } from '../../core/auth/auth.guard';

// Source signup-module ownership. Existing signup entry routes remain unchanged.
export const routes: Routes = [
  {
    path: 'account-onboarding',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./account-onboarding.component').then((module) => module.AccountOnboardingComponent),
  },
  {
    path: 'stripe-verification',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./stripe-verification.component').then(
        (module) => module.StripeVerificationComponent,
      ),
  },
  {
    path: 'uploaddeterminationletter',
    canActivate: [organizationAuthGuard],
    loadComponent: () =>
      import('./upload-determination-letter.component').then(
        (module) => module.UploadDeterminationLetterComponent,
      ),
  },
  {
    path: 'nonprofitinfo',
    canActivate: [organizationAuthGuard],
    loadComponent: () =>
      import('./nonprofit-info.component').then((module) => module.NonprofitInfoComponent),
    title: 'Nonprofit Information | GiveAnywhere',
  },
];
