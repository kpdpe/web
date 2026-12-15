import { PasswordFieldComponent } from '../../shared/forms/password-field.component';
import { PasswordRequirementsComponent } from '../../shared/forms/password-requirements.component';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { structuredApiRejection } from '../../core/api/api-response';
import { validationErrorMessage } from '../../core/api/api-error';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-account-recovery-page',
  imports: [PasswordFieldComponent, PasswordRequirementsComponent, ButtonModule, TextBoxModule, ReactiveFormsModule, RouterLink],
  templateUrl: './account-recovery.page.html',
  styleUrl: './account-recovery.page.css',
})
export class AccountRecoveryPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly changeDetector = inject(ChangeDetectorRef);

  readonly mode = (this.route.snapshot.data['recoveryMode'] ?? 'password') as
    'password' | 'username' | 'reset';
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  readonly form = this.formBuilder.nonNullable.group({
    username: [''],
    email: ['', Validators.email],
    code: [''],
    password: [''],
    confirmPassword: [''],
  });

  constructor() {
    const username = this.route.snapshot.queryParamMap.get('username') ?? '';
    this.form.patchValue({ username });
  }

  get title(): string {
    return this.mode === 'username'
      ? 'Recover your username.'
      : this.mode === 'reset'
        ? 'Set a new password.'
        : 'Reset your password.';
  }

  get description(): string {
    if (this.mode === 'username') return 'Enter the email address associated with your account.';
    if (this.mode === 'reset')
      return 'Enter the verification code sent to your email and choose a new password.';
    return 'Enter your username to receive a verification code.';
  }

  get submitLabel(): string {
    return this.mode === 'username'
      ? 'Send Username'
      : this.mode === 'reset'
        ? 'Update Password'
        : 'Send Verification Code';
  }

  submit(): void {
    if (this.isSubmitting) return;
    this.errorMessage = '';
    this.successMessage = '';
    const value = this.form.getRawValue();

    if (!this.valid(value)) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const request =
      this.mode === 'username'
        ? this.auth.requestUsername(value.email)
        : this.mode === 'reset'
          ? this.auth.resetPassword({
              username: value.username,
              password: value.password,
              code: value.code,
            })
          : this.auth.requestPasswordReset({ username: value.username.trim() });

    request.pipe(finalize(() => {
      this.isSubmitting = false;
      this.changeDetector.markForCheck();
    })).subscribe({
      next: (response) => {
        const result =
          response && typeof response === 'object' ? (response as Record<string, unknown>) : {};
        const rejection = structuredApiRejection(result);
        if (rejection) {
          this.errorMessage = rejection.message;
          return;
        }
        const codeSent = this.mode === 'password' && result['code_sent'] === true;
        if (result['errorMessage'] || (result['success'] === false && !codeSent)) {
          this.errorMessage = String(
            result['errorMessage'] || result['message'] || 'We could not complete this request.',
          );
          return;
        }
        if (
          this.mode === 'password' &&
          result['code_sent'] !== true &&
          result['status'] === 'FORCE_CHANGE_PASSWORD'
        ) {
          this.successMessage = 'Please log in using your username and temporary password.';
          void this.router.navigate(['/login'], { state: { message: this.successMessage } });
          return;
        }
        if (
          this.mode === 'password' &&
          (result['code_sent'] === false ||
            (result['code_sent'] !== true &&
              result['status'] !== 'CONFIRMED' &&
              result['success'] !== true))
        ) {
          this.errorMessage = 'The server did not confirm that a verification code was sent.';
          return;
        }
        this.handleSuccess(value.username.trim());
      },
      error: (error: unknown) => {
        const fallback = 'We could not complete this request. Verify the information and try again.';
        this.errorMessage = validationErrorMessage(error, fallback);
      },
    });
  }

  private valid(value: ReturnType<typeof this.form.getRawValue>): boolean {
    if (this.mode === 'username') {
      if (!value.email || this.form.controls.email.invalid)
        this.errorMessage = 'Enter a valid email address.';
    } else if (this.mode === 'password') {
      if (!value.username.trim())
        this.errorMessage = 'Enter your username.';
    } else if (
      !value.username.trim() ||
      !value.code.trim() ||
      value.password.length < 8 ||
      value.password !== value.confirmPassword
    ) {
      this.errorMessage =
        'Enter your username, verification code, and matching passwords of at least 8 characters.';
    }

    return !this.errorMessage;
  }

  private handleSuccess(username: string): void {
    if (this.mode === 'password') {
      void this.router.navigate(['/auth/updatepassword'], { queryParams: { username } });
      return;
    }

    if (this.mode === 'reset') {
      void this.router.navigate(['/login'], { queryParams: { passwordReset: 'success' } });
      return;
    }

    this.successMessage = 'Your username has been sent to the email address on the account.';
  }
}
