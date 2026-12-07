import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Subscription } from 'rxjs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { CrmOutreachService } from './crm-outreach.service';
import { socialCallbackPlatform } from './social-post.model';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-social-callback',
  imports: [ButtonModule],
  templateUrl: './social-callback.component.html',
  styleUrl: './social-callback.component.css',
})
export class SocialCallbackComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly outreach = inject(CrmOutreachService);
  private request?: Subscription;
  private returnTimer?: ReturnType<typeof setTimeout>;

  readonly loading = signal(true);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    const providerError = params.get('error_description') || params.get('error') || params.get('error_message');
    if (providerError) {
      this.fail(`Social platform authorization cancelled or failed: ${providerError}`);
      return;
    }

    // Provider state must never supply the authenticated tenant identity.
    const organizationId = organizationIdFor(this.sessions.session());
    if (!organizationId) {
      this.fail('Organization context not found. Please log in as an organization admin.');
      return;
    }
    const code = params.get('code')?.trim();
    if (!code) {
      this.fail('Authorization code missing from provider callback.');
      return;
    }
    const platform = socialCallbackPlatform(
      params.get('state') || '',
      params.get('platform') || sessionStorage.getItem('connecting_social_platform') || '',
    );
    if (!platform) {
      this.fail('Social platform is missing. Please reconnect the account.');
      return;
    }
    const state = params.get('state') || '';
    if (['tiktok', 'linkedin', 'x'].includes(platform) && (!state || state !== sessionStorage.getItem('connecting_social_state'))) {
      this.fail('Social authorization does not match this browser session. Please reconnect.');
      return;
    }
    const redirectUri = window.location.origin + window.location.pathname;
    this.request = this.outreach.completeSocialCallback(organizationId, platform, code, redirectUri, state).subscribe({
      next: () => {
        sessionStorage.removeItem('connecting_social_platform');
        sessionStorage.removeItem('connecting_social_state');
        this.loading.set(false);
        const platformTitle = platform.charAt(0).toUpperCase() + platform.slice(1);
        this.successMessage.set(`Successfully connected your ${platformTitle} account!`);
        this.returnTimer = setTimeout(() => this.goToPlatforms(), 1200);
      },
      error: (error: { error?: { message?: string }; message?: string }) => {
        this.fail(error?.error?.message || error?.message || 'Failed to complete social account connection.');
      },
    });
  }

  goToPlatforms(): void {
    clearTimeout(this.returnTimer);
    void this.router.navigateByUrl('/crm/socialplatforms');
  }

  ngOnDestroy(): void {
    clearTimeout(this.returnTimer);
    this.request?.unsubscribe();
  }

  private fail(message: string): void {
    this.loading.set(false);
    this.errorMessage.set(message);
  }
}
