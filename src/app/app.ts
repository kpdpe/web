import { CrmErrorExperienceDirective } from './shared/ui/crm-error-experience.directive';
import { SaveNoticeService } from './shared/ui/save-notice.service';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ReadableControlsDirective } from './shared/ui/readable-controls.directive';
import { Component, HostListener, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './core/auth/auth.service';
import { AuthSessionService } from './core/auth/auth-session.service';
import { SeoService } from './core/seo/seo.service';
import { SiteFooter } from './shared/layout/site-footer/site-footer';
import { SiteHeader } from './shared/layout/site-header/site-header';
import { OrganizationWorkspaceHeaderComponent } from './shared/layout/organization-workspace-header/organization-workspace-header.component';

@Component({
  imports: [CrmErrorExperienceDirective, ButtonModule, ReadableControlsDirective, RouterLink, RouterOutlet, SiteFooter, SiteHeader, OrganizationWorkspaceHeaderComponent],
  selector: 'app-root',
  host: { '[class.public-site]': '!isWorkspaceRoute()' },
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly saveNotice = inject(SaveNoticeService);
  readonly isWorkspaceRoute = signal(false);
  readonly isFullscreenRoute = signal(false);
  readonly isAccountMenuOpen = signal(false);
  readonly accountRoute = computed(() => {
    const accountType = this.session.session()?.accountType.toLowerCase();
    return accountType === 'organization' ? '/account/organizationprofile' : '/account/profile';
  });

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly session: AuthSessionService,
    seo: SeoService,
  ) {
    effect(() => {
      this.session.session();
      this.saveNotice.dismiss();
    });
    seo.initialize();
    this.setRouteMode(this.router.url);
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isAccountMenuOpen.set(false);
        this.setRouteMode(event.urlAfterRedirects);
      });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;

    if (target?.closest('.management-avatar')) {
      this.isAccountMenuOpen.update((open) => !open);
      return;
    }

    if (!target?.closest('.management-account-menu')) {
      this.isAccountMenuOpen.set(false);
    }
  }

  closeAccountMenu(): void {
    this.isAccountMenuOpen.set(false);
  }

  signOut(): void {
    this.auth.logout();
    this.isAccountMenuOpen.set(false);
    void this.router.navigateByUrl('/login');
  }

  private setRouteMode(url: string): void {
    // Shell selection depends on the path, never return parameters or fragments.
    url = url.split(/[?#]/, 1)[0].replace(/;[^/]*/g, '').toLowerCase();
    this.isFullscreenRoute.set(url.startsWith('/ai-assistant'));
    this.isWorkspaceRoute.set(
      url.startsWith('/dashboard') ||
        url === '/billing' ||
        url === '/growth/optimization' ||
        url === '/growth/marketing' ||
        url === '/growth/referrals' ||
        ['/addcard', '/addbank', '/paymentsources', '/verifybankaccount', '/ticket', '/admission', '/schedulepayment', '/team/', '/sponsornonprofit', '/individual/', '/individualpledgedonationhistory', '/newindividualpledgedonation', '/newuiindividualpledgedonation', '/resources/manage'].some(prefix => url === prefix || url.startsWith(prefix.endsWith('/') ? prefix : prefix + '/') || url.startsWith(prefix + '?')) ||
        url.startsWith('/workspace') ||
        url.startsWith('/organization-dashboard') ||
        url.startsWith('/individualdashboard') ||
        url.startsWith('/campaign') ||
        url.startsWith('/crm') ||
        url.startsWith('/event') ||
        url.startsWith('/store') ||
        url.startsWith('/auction') ||
        url.startsWith('/raffle') ||
        url.startsWith('/class') ||
        url.startsWith('/reports') ||
        url.startsWith('/staffmember') ||
        url.startsWith('/operations') ||
        url.startsWith('/community') ||
        url.startsWith('/ai-assistant') ||
        (url.startsWith('/account') && url !== '/account/socialplatforms/callback') ||
        url.startsWith('/personalization'),
    );
  }
}
