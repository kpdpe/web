import { ReferralDashboardComponent } from '../my-account/referral-dashboard.component';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { Component } from '@angular/core';

@Component({
  selector: 'app-individual-referrals',
  imports: [IndividualFeatureShellComponent, ReferralDashboardComponent],
  templateUrl: './individual-referrals.component.html',
  styleUrl: './individual-referrals.component.css',
})
export class IndividualReferralsComponent {}
