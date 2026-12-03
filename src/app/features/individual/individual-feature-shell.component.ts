import { IndividualDashboardNavigationComponent } from './individual-dashboard-navigation.component';
import { Component, Input, inject } from '@angular/core';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { AuthSessionService } from '../../core/auth/auth-session.service';

@Component({
  selector: 'app-individual-feature-shell',
  imports: [ManagementBannerComponent, IndividualDashboardNavigationComponent],
  templateUrl: './individual-feature-shell.component.html',
  styleUrl: './individual-feature-shell.component.css',
})
export class IndividualFeatureShellComponent {
  private readonly sessions = inject(AuthSessionService);

  isIndividual(): boolean {
    return ['individual', 'user'].includes(
      this.sessions.session()?.accountType.toLowerCase() ?? '',
    );
  }

  @Input()
  title = '';

  @Input()
  titleLight = '';

  @Input()
  active = '';

  @Input()
  heroImage = '/assets/individual-dashboard/find.png';
}
