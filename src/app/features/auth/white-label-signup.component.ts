import { SocialAttributionService } from '../../core/query-params/social-attribution.service';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';

@Component({
  selector: 'app-white-label-signup',
  imports: [ButtonModule, RouterLink],
  host: { class: 'web-source-page' },
  templateUrl: './white-label-signup.component.html',
  styleUrl: './white-label-signup.component.css',
})
export class WhiteLabelSignupComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly sessions = inject(AuthSessionService);
  private readonly socialAttribution = inject(SocialAttributionService);
  private readonly destroyRef = inject(DestroyRef);
  readonly isPledge = this.route.snapshot.data['givingKind'] === 'pledge';
  readonly organizationName = signal('');
  readonly errorMessage = signal('');
  readonly ready = signal(false);
  campaignId = '';
  organizationId = '';
  continuationParams: Params = {};
  returnUrl = '';

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    const legacy = this.legacyContext();
    this.campaignId =
      params.get('campaignId') || params.get('qrcode_id') || legacy?.campaignId || '';
    this.organizationId =
      params.get('ownerId') || params.get('organizationid') || legacy?.organizationId || '';
    this.organizationName.set(this.route.snapshot.paramMap.get('name') || 'this nonprofit');
    if (!this.campaignId.trim() || !this.organizationId.trim()) {
      this.errorMessage.set(
        'This giving link is missing its organization or campaign. Return to the nonprofit giving page and reopen signup.',
      );
      return;
    }
    const destination = this.isPledge ? '/individual/pledgedonation' : '/individual/recuringsetup';
    const context: Params = {
      ...this.route.snapshot.queryParams,
      ownerId: this.organizationId,
      organizationid: this.organizationId,
      iswhitelabel: 'true',
    };
    // Carry context in the URL, not credentials or a fabricated authenticated session.
    delete context['returnUrl'];
    this.returnUrl = this.router
      .createUrlTree([destination, this.campaignId], { queryParams: context })
      .toString();
    this.continuationParams = { ...context, accountType: 'individual', returnUrl: this.returnUrl };
    this.ready.set(true);
    this.auth
      .getWhiteLabelCampaignInfo(this.campaignId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const name = response?.['organization'];
          if (typeof name === 'string' && name.trim()) this.organizationName.set(name);
        },
        error: () =>
          this.errorMessage.set(
            'The organization name could not be loaded. You can still sign in using this campaign link.',
          ),
      });
  }

  continueGiving(): void {
    if (!this.ready()) return;
    const type = this.sessions.session()?.accountType.toLowerCase();
    if (!this.sessions.isAuthenticated()) {
      void this.router.navigate(['/auth/login'], { queryParams: this.continuationParams });
    } else if (type === 'individual' || type === 'user') {
      void this.router.navigateByUrl(this.returnUrl);
    } else {
      this.errorMessage.set(
        'An individual donor account is required. Sign in with your individual account to continue.',
      );
    }
  }

  cancel(): void {
    if (!this.ready()) return;
    const url = new URL(appEnvironment.campaignSiteUrl);
    url.searchParams.set('organizationid', this.organizationId);
    url.searchParams.set('qrcode_id', this.campaignId);
    for (const key of ['emailid', 'actionid']) {
      const value = this.route.snapshot.queryParamMap.get(key);
      if (value) url.searchParams.set(key, value);
    }
    localStorage.removeItem(this.isPledge ? 'whitelabelpledgedata' : 'whitelabelrecurringdata');
    this.redirectToGiving(this.socialAttribution.checkoutUrl(url.toString(), this.campaignId));
  }

  redirectToGiving(url: string): void {
    window.location.assign(url);
  }

  private legacyContext(): { campaignId: string; organizationId: string } | null {
    try {
      const value = JSON.parse(
        localStorage.getItem(this.isPledge ? 'whitelabelpledgedata' : 'whitelabelrecurringdata') ||
          'null',
      );
      return typeof value?.campaignId === 'string' && typeof value?.organizationId === 'string'
        ? value
        : null;
    } catch {
      return null;
    }
  }
}
