import {
  AssetDownloadService,
  fetchAssetWithFallback,
} from '../../shared/downloads/asset-download.service';
import { DownloadFallbackComponent } from '../../shared/downloads/download-fallback.component';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  catchError,
  combineLatest,
  distinctUntilChanged,
  finalize,
  of,
  switchMap,
  throwError,
} from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { IndividualService } from '../individual/individual.service';
import { isSecureOnboardingUrl } from './nonprofit-info.component';

@Component({
  selector: 'app-stripe-verification',
  imports: [ButtonModule, DownloadFallbackComponent],
  host: { class: 'web-source-page' },
  templateUrl: './stripe-verification.component.html',
  styleUrl: './stripe-verification.component.css',
})
export class StripeVerificationComponent implements OnInit {
  private readonly assets = inject(AssetDownloadService);
  readonly downloading = signal(false);
  readonly downloadFallbackUrl = signal('');
  private readonly accounts = inject(MyAccountService);
  private readonly individual = inject(IndividualService);
  private readonly sessions = inject(AuthSessionService);
  private readonly sessionChanges = toObservable(this.sessions.session).pipe(
    distinctUntilChanged(
      (previous, current) =>
        previous?.accountId === current?.accountId &&
        previous?.organizationId === current?.organizationId &&
        previous?.accountType === current?.accountType &&
        previous?.token === current?.token,
    ),
  );
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly refreshVersion = signal(0);
  private readonly refreshChanges = toObservable(this.refreshVersion);
  readonly isLoading = signal(true);
  readonly isReady = signal(false);
  readonly errorMessage = signal('');
  readonly posterUrl = signal('');
  readonly qrCodeUrl = signal('');
  readonly isIndividual = signal(false);

  ngOnInit(): void {
    combineLatest([this.sessionChanges, this.refreshChanges])
      .pipe(
        switchMap(([session]) => {
          this.downloadFallbackUrl.set('');
          this.isReady.set(false);
          this.posterUrl.set('');
          this.qrCodeUrl.set('');
          this.errorMessage.set('');
          this.isIndividual.set(['individual', 'user'].includes(session?.accountType ?? ''));
          if (!session || (!this.isIndividual() && session.accountType !== 'organization')) {
            this.isLoading.set(false);
            this.errorMessage.set('Sign in to the account being onboarded to continue.');
            return of(false);
          }
          this.isLoading.set(true);
          // Source's active flow refreshes status; its embedded Connect mount is commented out.
          // Recheck the server after bank setup instead of trusting the public ps=true flag.
          return this.accounts.getOnboardingAccountSession(session).pipe(
            switchMap(() => {
              if (!this.isCurrentSession(session))
                return throwError(() => new Error('Account changed.'));
              return this.isIndividual()
                ? this.accounts.completeIndividualOnboarding(session)
                : this.accounts.completeOrganizationOnboarding(session);
            }),
            switchMap((result) => {
              if (!this.isCurrentSession(session)) return of(false);
              if (!result || typeof result !== 'object')
                return throwError(() => new Error('Invalid onboarding response.'));
              if (typeof result.status === 'string')
                this.sessions.setSession({
                  ...this.sessions.session()!,
                  statusOfAccount: result.status,
                });
              if (this.isIndividual()) return of(true);
              if (isSecureOnboardingUrl(result.poster_url)) this.posterUrl.set(result.poster_url);
              if (isSecureOnboardingUrl(result.qrcode_url)) this.qrCodeUrl.set(result.qrcode_url);
              if (result.require_upload_determination_letter === true) {
                void this.router.navigate(['/signup/uploaddeterminationletter'], {
                  queryParams: this.route.snapshot.queryParams,
                });
                return of(false);
              }
              return this.accounts.getSubscription(session).pipe(
                switchMap((subscription) => {
                  if (!this.isCurrentSession(session)) return of(false);
                  if (!subscription?.['current_subscription_info'])
                    return throwError(() => new Error('Subscription information is missing.'));
                  this.sessions.setSession({
                    ...this.sessions.session()!,
                    subscriptionInfo: subscription['current_subscription_info'] as Record<
                      string,
                      unknown
                    >,
                  });
                  const paymentSource = subscription['default_payment_source'] as Record<
                    string,
                    unknown
                  > | null;
                  if (paymentSource?.['wallet_id']) return of(true);
                  return this.individual.getWallet(session).pipe(
                    switchMap((wallet) => {
                      if (!this.isCurrentSession(session)) return of(false);
                      if (!wallet)
                        return throwError(() => new Error('Unable to check payment sources.'));
                      if (Array.isArray(wallet['bank_accounts']) && wallet['bank_accounts'].length)
                        return of(true);
                      void this.router.navigate(['/addbank'], {
                        queryParams: {
                          ...this.route.snapshot.queryParams,
                          onboarding: true,
                          issignup: true,
                        },
                      });
                      return of(false);
                    }),
                  );
                }),
              );
            }),
            catchError(() => {
              if (this.isCurrentSession(session))
                this.errorMessage.set('Unable to verify onboarding. Please retry.');
              return of(false);
            }),
            finalize(() => this.isLoading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((ready) => this.isReady.set(ready));
  }

  retry(): void {
    this.refreshVersion.update((value) => value + 1);
  }
  goToManagementConsole(): void {
    if (this.isReady())
      void this.router.navigate([this.isIndividual() ? '/individualdashboard' : '/dashboard']);
  }
  goToHomePage(): void {
    if (this.isReady())
      void this.router.navigate([
        this.isIndividual() ? '/individualdashboard' : '/organization-dashboard',
      ]);
  }
  downloadPoster(): void {
    this.openDownload(this.posterUrl(), 'poster');
  }
  downloadQrCode(): void {
    this.openDownload(this.qrCodeUrl(), 'qrcode');
  }
  private openDownload(url: string, kind: 'poster' | 'qrcode'): void {
    const session = this.sessions.session();
    if (!session || !this.isReady() || !isSecureOnboardingUrl(url) || this.downloading()) return;
    this.downloading.set(true);
    this.downloadFallbackUrl.set('');
    fetchAssetWithFallback(this.assets, url, {
      isCurrent: () => this.isCurrentSession(session),
      onFallback: (link) => this.downloadFallbackUrl.set(link),

    })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.downloading.set(false)),
      )
      .subscribe({
        next: (blob) => {
          if (this.isCurrentSession(session)) this.assets.save(blob, kind);
        },
        error: () => this.errorMessage.set('Unable to download this file. Please retry.'),
      });
  }
  private isCurrentSession(expected: AuthSession): boolean {
    const current = this.sessions.session();
    return (
      current?.accountId === expected.accountId &&
      current.organizationId === expected.organizationId &&
      current.accountType === expected.accountType &&
      current.token === expected.token
    );
  }
}
