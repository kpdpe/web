import { PasswordRequirementsComponent } from '../../shared/forms/password-requirements.component';
import { PasswordFieldComponent } from '../../shared/forms/password-field.component';
import { validationErrorMessage } from '../../core/api/api-error';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService, LoginChallengeError } from '../../core/auth/auth.service';
import {
  AuthSession,
  AuthSessionService,
  requiresOrganizationOnboarding,
} from '../../core/auth/auth-session.service';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';

@Component({
  selector: 'app-login-page',
  imports: [PasswordRequirementsComponent, PasswordFieldComponent, ReactiveFormsModule, RouterLink, TextBoxModule, ButtonModule],
  templateUrl: './login.page.html',
  styleUrl: './login.page.css',
})
export class LoginPage {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly sessions = inject(AuthSessionService);
  get sessionTimedOut(): boolean {
    return (
      this.sessions.sessionTimedOut() ||
      this.route.snapshot.queryParamMap.get('reason') === 'session-timeout'
    );
  }
  readonly query = inject(QueryParamPreservationService);

  submitted = false;
  isSubmitting = false;

  errorMessage = '';
  successMessage = '';
  challengeMode: 'password' | 'mfa' | 'new-password' = 'password';
  private challenge: Record<string, unknown> | null = null;

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    otpCode: [''],
    newPassword: [''],
    confirmPassword: [''],
  });

  onSubmit(): void {
    if (this.isSubmitting) return;
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.loginForm.markAllAsTouched();

    if (!this.isCurrentStepValid()) {
      return;
    }

    this.isSubmitting = true;
    const rawValue = this.loginForm.getRawValue();

    if (this.challengeMode === 'mfa') {
      this.auth
        .verifyMfa({
          username: rawValue.username,
          accountId: this.stringChallengeValue('account_id'),
          code: rawValue.otpCode,
          accessToken: this.stringChallengeValue('access_token'),
          session: this.stringChallengeValue('session'),
          mfaType: this.stringChallengeValue('mfa_type'),
        })
        .pipe(
          finalize(() => {
            this.isSubmitting = false;
            this.changeDetector.markForCheck();
          }),
        )
        .subscribe({
          next: (session) => this.completeLogin(session),
          error: (error) => {
            this.loginForm.controls.otpCode.reset();
            if (error instanceof LoginChallengeError) this.handleLoginError(error);
            else
              this.errorMessage = validationErrorMessage(
                error,
                'We could not verify that code. Try the latest code, or go back to login to start a new verification session.',
              );
          },
        });
      return;
    }

    if (this.challengeMode === 'new-password') {
      if (rawValue.newPassword !== rawValue.confirmPassword) {
        this.isSubmitting = false;
        this.errorMessage = 'The new passwords do not match.';
        return;
      }

      this.auth
        .login({
          username: rawValue.username,
          password: rawValue.password,
          newPassword: rawValue.newPassword,
          session: this.stringChallengeValue('session'),
        })
        .pipe(
          finalize(() => {
            this.isSubmitting = false;
            this.changeDetector.markForCheck();
          }),
        )
        .subscribe({
          next: (session) => this.completeLogin(session),
          error: (error) => this.handleLoginError(error),
        });
      return;
    }

    this.auth
      .login(rawValue)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.changeDetector.markForCheck();
        }),
      )
      .subscribe({
        next: (session) => this.completeLogin(session),
        error: (error) => this.handleLoginError(error),
      });
  }

  get mfaInstructions(): string {
    const type = this.stringChallengeValue('mfa_type').toUpperCase();
    if (type.includes('SMS'))
      return 'Enter the 6-digit verification code sent to your registered phone by SMS.';
    if (type.includes('SOFTWARE_TOKEN') || type.includes('TOTP'))
      return 'Enter the current 6-digit code from your authenticator app.';
    return 'Enter the 6-digit code from your configured authenticator app or SMS verification.';
  }

  restartLogin(): void {
    if (this.isSubmitting) return;
    this.challenge = null;
    this.challengeMode = 'password';
    this.loginForm.patchValue({ password: '', otpCode: '', newPassword: '', confirmPassword: '' });
    this.submitted = false;
    this.errorMessage = '';
    this.successMessage = '';
  }

  get submitLabel(): string {
    if (this.isSubmitting) {
      return this.challengeMode === 'mfa' ? 'Verifying...' : 'Signing in...';
    }

    if (this.challengeMode === 'mfa') {
      return 'Verify Code';
    }

    if (this.challengeMode === 'new-password') {
      return 'Update Password';
    }

    return 'Login';
  }

  private completeLogin(session: AuthSession): void {
    this.successMessage = 'You are signed in.';
    if (requiresOrganizationOnboarding(session)) {
      void this.router.navigateByUrl('/signup/account-onboarding');
      return;
    }
    const accountType = session.accountType.toLowerCase();
    const destination =
      this.returnUrl === '/dashboard' && (accountType === 'user' || accountType === 'individual')
        ? '/individualdashboard'
        : this.returnUrl;
    void this.router.navigateByUrl(destination);
  }

  private handleLoginError(error: unknown): void {
    if (error instanceof LoginChallengeError) {
      this.challengeMode = error.challengeType === 'mfa' ? 'mfa' : 'new-password';
      this.challenge = error.challenge;
      this.loginForm.controls.otpCode.reset();
      this.errorMessage =
        error.challengeType === 'mfa'
          ? ''
          : 'This account requires a new password before continuing.';
      return;
    }

    this.errorMessage = validationErrorMessage(
      error,
      'We could not sign you in. Please check your username and password.',
    );
  }

  private isCurrentStepValid(): boolean {
    const rawValue = this.loginForm.getRawValue();

    if (!rawValue.username || !rawValue.password) {
      this.loginForm.markAllAsTouched();
      return false;
    }

    if (this.challengeMode === 'mfa' && !/^\d{6}$/.test(rawValue.otpCode)) {
      this.errorMessage = 'Enter the 6-digit verification code.';
      return false;
    }

    if (this.challengeMode === 'new-password') {
      if (!rawValue.newPassword || !rawValue.confirmPassword) {
        this.errorMessage = 'Enter and confirm your new password.';
        return false;
      }

      if (rawValue.newPassword !== rawValue.confirmPassword) {
        this.errorMessage = 'The new passwords do not match.';
        return false;
      }
    }

    return true;
  }

  private stringChallengeValue(key: string): string {
    const value = this.challenge?.[key];
    return typeof value === 'string'
      ? value
      : value === null || value === undefined
        ? ''
        : String(value);
  }

  private get returnUrl(): string {
    const value = this.route.snapshot.queryParamMap.get('returnUrl');
    return value?.startsWith('/') && !value.startsWith('//') ? value : '/dashboard';
  }
}
