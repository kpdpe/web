import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { Component, inject } from '@angular/core';

import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

import { AuthSessionService } from '../../core/auth/auth-session.service';

@Component({
  selector: 'app-individual-reward-eligibility',
  imports: [ButtonModule, RouterLink, IndividualFeatureShellComponent],
  templateUrl: './reward-eligibility.component.html',
  styleUrl: './reward-eligibility.component.css',
})
export class RewardEligibilityComponent {
  private readonly sessions = inject(AuthSessionService);
  readonly backLink = ['individual', 'user'].includes(
    this.sessions.session()?.accountType.toLowerCase() ?? '',
  )
    ? '/individualdashboard'
    : '/dashboard';
}
