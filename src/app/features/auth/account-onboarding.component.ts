import { sessionMatches } from '../../core/auth/auth-session.service';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  catchError,
  combineLatest,
  distinctUntilChanged,
  filter,
  finalize,
  forkJoin,
  of,
  switchMap,
  takeUntil,
  throwError,
} from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { IndividualService } from '../individual/individual.service';
import { isSecureOnboardingUrl } from './nonprofit-info.component';

@Component({
  selector: 'app-stripe',
  imports: [ButtonModule],
  host: { class: 'web-source-page' },
  templateUrl: './account-onboarding.component.html',
  styleUrl: './account-onboarding.component.css',
})
export class AccountOnboardingComponent implements OnInit {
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
  private hasOrganizationTypes = false;
  readonly isLoading = signal(true);
  readonly isSubmitting = signal(false);
  readonly isOnboardingComplete = signal<boolean | null>(null);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    combineLatest([this.sessionChanges, this.refreshChanges])
      .pipe(
        switchMap(([session]) => {
          this.isOnboardingComplete.set(null);
          this.hasOrganizationTypes = false;
          this.errorMessage.set('');
          if (!session || session.accountType !== 'organization') {
            this.isLoading.set(false);
            this.errorMessage.set('Sign in as your nonprofit organization to continue.');
            return of(null);
          }
          this.isLoading.set(true);
          return forkJoin({
            status: this.accounts.getOnboardingStatus(session),
            profile: this.accounts.getProfile(session),
          }).pipe(
            catchError(() => {
              this.errorMessage.set('Unable to check onboarding status. Please retry.');
              return of(null);
            }),
            finalize(() => this.isLoading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => {
        if (!result) return;
        if (typeof result.status !== 'boolean') {
          this.errorMessage.set('The server returned an invalid onboarding status. Please retry.');
          return;
        }
        this.isOnboardingComplete.set(result.status);
        this.hasOrganizationTypes =
          Array.isArray(result.profile['types']) && result.profile['types'].length > 0;
      });
  }

  retry(): void {
    this.refreshVersion.update((value) => value + 1);
  }

  continue(): void {
    const session = this.sessions.session();
    if (
      !session ||
      session.accountType !== 'organization' ||
      this.isLoading() ||
      this.isSubmitting() ||
      this.isOnboardingComplete() === null
    )
      return;
    if (!this.isOnboardingComplete() && !this.hasOrganizationTypes) {
      void this.router.navigate(['/signup/nonprofitinfo'], {
        queryParams: this.route.snapshot.queryParams,
      });
      return;
    }
    this.errorMessage.set('');
    this.isSubmitting.set(true);
    if (!this.isOnboardingComplete()) {
      this.accounts
        .getOnboardingUrl(session)
        .pipe(
          takeUntil(
            this.sessionChanges.pipe(filter((current) => !this.isCurrentSession(session, current))),
          ),
          takeUntilDestroyed(this.destroyRef),
          finalize(() => this.isSubmitting.set(false)),
        )
        .subscribe({
          next: (url) => {
            if (!this.isCurrentSession(session)) return;
            if (isSecureOnboardingUrl(url)) this.redirectToOnboarding(url);
            else this.errorMessage.set('The server did not return a valid secure onboarding link.');
          },
          error: () => this.errorMessage.set('Unable to start onboarding. Please retry.'),
        });
      return;
    }

    this.accounts
      .completeOrganizationOnboarding(session)
      .pipe(
        switchMap((result) => {
          if (!this.isCurrentSession(session))
            return throwError(() => new Error('Account changed.'));
          if (typeof result?.status === 'string')
            this.sessions.setSession({
              ...this.sessions.session()!,
              statusOfAccount: result.status,
            });
          if (result?.require_upload_determination_letter === true) {
            void this.router.navigate(['/signup/uploaddeterminationletter'], {
              queryParams: { ...this.route.snapshot.queryParams, flow: 'signup-onboarding' },
            });
            return of(null);
          }
          return this.accounts.getSubscription(session);
        }),
        switchMap((subscription) => {
          if (!subscription || !this.isCurrentSession(session)) return of(null);
          const plan = subscription['current_subscription_info'] as
            Record<string, unknown> | undefined;
          if (!plan || typeof plan['subscription'] !== 'string')
            return throwError(() => new Error('Subscription information is missing.'));
          this.sessions.setSession({ ...this.sessions.session()!, subscriptionInfo: plan });
          const needsPayment =
            !plan['bypass_payment'] &&
            plan['subscription'] !== 'start' &&
            subscription['default_payment_source'] == null;
          if (!needsPayment) return of(false);
          return this.individual.getWallet(session).pipe(
            switchMap((wallet) => {
              if (!wallet) return throwError(() => new Error('Unable to check payment sources.'));
              return of(
                !(Array.isArray(wallet['bank_accounts']) && wallet['bank_accounts'].length > 0),
              );
            }),
          );
        }),
        takeUntil(
          this.sessionChanges.pipe(filter((current) => !this.isCurrentSession(session, current))),
        ),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe({
        next: (needsBank) => {
          if (needsBank === null || !this.isCurrentSession(session)) return;
          void this.router.navigate([needsBank ? '/addbank' : '/dashboard'], {
            queryParams: needsBank
              ? { ...this.route.snapshot.queryParams, onboarding: true, issignup: true }
              : this.route.snapshot.queryParams,
          });
        },
        error: () =>
          this.errorMessage.set(
            'Unable to finish onboarding. Please retry; your account has not been marked complete here.',
          ),
      });
  }

  redirectToOnboarding(url: string): void {
    window.location.assign(url);
  }

  private isCurrentSession(expected: AuthSession, current = this.sessions.session()): boolean {
    return sessionMatches(expected, current);
  }
}
