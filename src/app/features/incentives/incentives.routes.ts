import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

// Preserve the source Incentives module's URLs and authentication requirements.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'referrals' },
  {
    path: 'referrals',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../individual/individual-web-repo.pages').then(
        (module) => module.IndividualReferralsComponent,
      ),
    title: 'Referral Program | GiveAnywhere',
  },
  {
    path: 'rewards',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../individual/individual-web-repo.pages').then(
        (module) => module.RewardEligibilityComponent,
      ),
    title: 'Rewards Eligibility | GiveAnywhere',
  },
  { path: 'rewardeligibility', pathMatch: 'full', redirectTo: 'rewards' },
];
