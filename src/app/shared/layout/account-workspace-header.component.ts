import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { WorkspaceAccountMenuComponent } from '../ui/workspace-account-menu.component';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-account-workspace-header',
  imports: [RouterLink, RouterLinkActive, WorkspaceAccountMenuComponent],
  templateUrl: './account-workspace-header.component.html',
  styleUrl: './account-workspace-header.component.css',
})
export class AccountWorkspaceHeaderComponent {
  private readonly session = inject(AuthSessionService).session;
  readonly accountContext = input<'auto' | 'individual'>('auto');
  readonly individual = computed(
    () =>
      this.accountContext() === 'individual' ||
      !['organization', 'staff'].includes(this.session()?.accountType.trim().toLowerCase() ?? ''),
  );
  readonly home = computed(() => (this.individual() ? '/individualdashboard' : '/dashboard'));

  readonly isProduction =  computed(
    () =>  environment.production
  );
  
}
