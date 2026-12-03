import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

@Component({
  selector: 'app-individual-dashboard-navigation',
  imports: [AccountWorkspaceHeaderComponent],
  templateUrl: './individual-dashboard-navigation.component.html',
  styleUrl: './individual-dashboard-navigation.component.css',
})
export class IndividualDashboardNavigationComponent {
  readonly accountContext = inject(Router)
    .url.split(/[?#]/, 1)[0]
    .startsWith('/individualdashboard')
    ? ('individual' as const)
    : ('auto' as const);
}
