import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

@Component({
  selector: 'app-newui-otp',
  imports: [ReactiveFormsModule, RouterLink, ButtonModule, TextBoxModule],
  host: { class: 'web-source-page' },
  templateUrl: './email-verification.component.html',
  styleUrl: './email-verification.component.css',
})
export class EmailVerificationComponent {
  private readonly auth = inject(AuthService);
  private readonly sessions = inject(AuthSessionService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  readonly busy = signal(false);
  readonly errorMessage = signal('');
  readonly statusMessage = signal('Enter the verification code sent to your email address.');
  readonly form = inject(FormBuilder).nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  verify(): void {
    this.form.markAllAsTouched();
    if (this.busy() || this.form.invalid) return;
    const pending = this.auth.pendingEmailVerification();
    const session = this.sessions.session();
    const accountId = pending?.accountId || session?.accountId;
    if (!accountId) {
      this.errorMessage.set(
        'Your verification context is missing. Return to signup or sign in to recover your account.',
      );
      return;
    }
    this.busy.set(true);
    this.errorMessage.set('');
    this.auth
      .verifyEmail(accountId, this.form.controls.code.value.trim())
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: () => {
          const currentPending = this.auth.pendingEmailVerification();
          const currentSession = this.sessions.session();
          if ((currentPending?.accountId || currentSession?.accountId) !== accountId) {
            this.errorMessage.set(
              'Your account changed. Reopen verification for the current account.',
            );
            return;
          }
          this.auth.clearPendingEmailVerification();
          this.form.reset();
          this.statusMessage.set('Your email is verified.');
          const accountType = pending?.accountType || session?.accountType;
          const requestedReturn = this.route.snapshot.queryParamMap.get('returnUrl');
          const safeReturn =
            requestedReturn?.startsWith('/') &&
            !requestedReturn.startsWith('//') &&
            !requestedReturn.includes('\\') &&
            !/[\r\n]/.test(requestedReturn)
              ? requestedReturn
              : null;
          const destination =
            safeReturn ||
            (accountType === 'organization'
              ? '/signup/account-onboarding'
              : '/individualdashboard');
          // Email verification is not authentication. Never fabricate a token or session.
          if (currentSession?.accountId === accountId) {
            if (safeReturn) {
              void this.router.navigateByUrl(safeReturn);
              return;
            }
            void this.router.navigate([destination], {
              queryParams: this.route.snapshot.queryParams,
            });
          } else {
            const returnUrl =
              safeReturn ||
              this.router
                .createUrlTree([destination], { queryParams: this.route.snapshot.queryParams })
                .toString();
            void this.router.navigate(['/auth/login'], { queryParams: { returnUrl } });
          }
        },
        error: () =>
          this.errorMessage.set(
            'Unable to verify that code. Check the latest email and try again.',
          ),
      });
  }

  resend(): void {
    if (this.busy()) return;
    const accountId =
      this.auth.pendingEmailVerification()?.accountId || this.sessions.session()?.accountId;
    const username = this.route.snapshot.queryParamMap.get('username')?.trim();
    if (!accountId && !username) {
      this.errorMessage.set('Return to signup or sign in to recover your verification context.');
      return;
    }
    this.busy.set(true);
    this.errorMessage.set('');
    const request = username
      ? this.auth.sendPendingEmailVerification(username)
      : this.auth.resendEmailVerification(accountId!);
    request
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: () =>
          this.statusMessage.set('A new verification code has been requested. Check your email.'),
        error: () => this.errorMessage.set('Unable to resend the code. Please try again.'),
      });
  }
}
