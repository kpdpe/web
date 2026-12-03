import { PasswordRequirementsComponent } from '../../shared/forms/password-requirements.component';
import { PasswordFieldComponent } from '../../shared/forms/password-field.component';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-eincheck',
  imports: [PasswordRequirementsComponent, PasswordFieldComponent, ReactiveFormsModule, ButtonModule, TextBoxModule],
  host: { class: 'web-source-page' },
  templateUrl: './ein-check.component.html',
  styleUrl: './ein-check.component.css',
})
export class EinCheckComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  readonly draft = this.auth.getOrganizationSignupDraft();
  readonly busy = signal(false);
  readonly accountCreated = signal(false);
  readonly errorMessage = signal('');
  readonly form = inject(FormBuilder).nonNullable.group({
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  correctEin(): void {
    if (this.busy()) return;
    void this.router.navigate(['/signup/organizationsignup'], {
      queryParams: this.route.snapshot.queryParams,
    });
  }

  continueNewOrganization(): void {
    if (this.busy() || this.accountCreated()) return;
    this.form.markAllAsTouched();
    if (!this.draft) {
      this.errorMessage.set('Your signup details have expired. Return to signup to continue.');
      return;
    }
    if (this.form.invalid) return;
    this.busy.set(true);
    this.errorMessage.set('');
    this.auth
      .registerOrganization({
        ...this.draft,
        password: this.form.controls.password.value,
        ignoreEin: true,
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (response?.status === 'failed_ein') {
            this.errorMessage.set(
              'The EIN is still not accepted. Correct the EIN or contact support.',
            );
            return;
          }
          if (typeof response?.account_id !== 'string' || !response.account_id.trim()) {
            this.errorMessage.set(
              'The server did not return an account ID. Sign in or contact support before repeating signup.',
            );
            return;
          }
          this.accountCreated.set(true);
          this.form.reset();
          this.auth.clearOrganizationSignupDraft();
          try {
            this.auth.prepareEmailVerification(response.account_id, 'organization');
          } catch {
            this.errorMessage.set(
              'Your account was created, but verification context could not be saved. Sign in to continue; do not repeat signup.',
            );
            return;
          }
          void this.router.navigate(['/auth/emailverification'], {
            queryParams: this.route.snapshot.queryParams,
          });
        },
        error: () =>
          this.errorMessage.set(
            'Unable to create your organization. Please check your details and retry.',
          ),
      });
  }
}
