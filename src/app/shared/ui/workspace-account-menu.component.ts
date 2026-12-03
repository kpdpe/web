import { MyAccountService } from '../../features/my-account/my-account.service';
import { MenuModule } from '@syncfusion/ej2-angular-navigations';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

@Component({
  selector: 'app-workspace-account-menu',
  imports: [MenuModule],
  templateUrl: './workspace-account-menu.component.html',
  styleUrl: './workspace-account-menu.component.css',
})
export class WorkspaceAccountMenuComponent {
  private readonly accounts = inject(MyAccountService);
  private readonly sessions = inject(AuthSessionService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly session = this.sessions.session;
  readonly imageFailed = signal(false);
  readonly avatarUrl = computed(() => {
    const image = this.accounts.profileImage();
    return !this.imageFailed() && image?.accountId === this.session()?.accountId && image?.url
      ? image.url
      : '/assets/management-console/profile-avatar.svg';
  });

  constructor() {
    effect((onCleanup) => {
      const session = this.session();
      if (!session?.accountId) return;
      const request = this.accounts.getProfile(session).subscribe({ error: () => {} });
      onCleanup(() => request.unsubscribe());
    });
    effect(() => {
      this.accounts.profileImage();
      this.imageFailed.set(false);
    });
  }

  readonly accountContext = input<'auto' | 'individual'>('auto');

  readonly accountName = computed(() => this.session()?.username || 'My Account');
  readonly isStaffAccount = computed(() => {
    return this.session()?.accountType.trim().toLowerCase() === 'staff';
  });
  readonly accountLabel = computed(() => {
    if (this.accountContext() === 'individual') return 'Individual Account';
    if (this.isStaffAccount()) return 'Staff Account';
    const session = this.session();
    const type = session?.accountType.toLowerCase().replaceAll(/[^a-z]/g, '') || '';
    return type === 'organization' ? 'Organization Account' : 'Individual Account';
  });
  readonly accountRoute = computed(() =>
    this.accountContext() === 'individual'
      ? '/account/profile'
      : this.session()?.accountType.trim().toLowerCase() === 'organization' &&
          !this.isStaffAccount()
        ? '/account/organizationprofile'
        : '/account/profile',
  );

  readonly accountItems = [
    {
      id: 'account',
      text: 'Account',
      items: [
        { id: 'profile', text: 'My Account' },
        { id: 'signout', text: 'Sign Out' },
      ],
    },
  ];
  accountSelected(event: { item: { id?: string } }): void {
    if (event.item.id === 'profile') void this.router.navigateByUrl(this.accountRoute());
    if (event.item.id === 'signout') this.signOut();
  }

  signOut(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
