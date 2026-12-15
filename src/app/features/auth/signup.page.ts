import { PasswordFieldComponent } from '../../shared/forms/password-field.component';
import { validationErrorMessage } from '../../core/api/api-error';
import { passwordPolicyValidator } from '../../shared/forms/password-policy';
import { PasswordRequirementsComponent } from '../../shared/forms/password-requirements.component';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  ActivatedRoute,
  NavigationEnd,
  NavigationStart,
  Router,
  RouterLink,
} from '@angular/router';
import { finalize, filter, Observable, takeUntil } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthService } from '../../core/auth/auth.service';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';

@Component({
  selector: 'app-signup-page',
  imports: [PasswordFieldComponent, PasswordRequirementsComponent, ReactiveFormsModule, RouterLink, ButtonModule, TextBoxModule, DialogModule],
  templateUrl: './signup.page.html',
  styleUrl: './signup.page.css',
})
export class SignupPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetector = inject(ChangeDetectorRef);
  readonly query = inject(QueryParamPreservationService);

  submitted = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  codeDialog: 'promoCode' | 'referralCode' | 'referralProgramCode' | null = null;
  codeApplyAttempted = false;
  readonly codeForm = this.formBuilder.nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(24)]],
  });

  readonly signupForm = this.formBuilder.nonNullable.group({
    username: ['', [Validators.required, Validators.pattern(/^\S+$/)]],
    email: ['', [Validators.required, Validators.email]],
    ein: [''],
    password: [
      '',
      [
        Validators.required,
        passwordPolicyValidator,
      ],
    ],
    promoCode: [''],
    referralCode: [''],
    referralProgramCode: [''],
    subscription: ['start'],
    billingFrequency: ['annually'],
  });

  get isIndividual(): boolean {
    const accountType = this.route.snapshot.queryParamMap.get('accountType')?.toLowerCase();
    const url = this.router.url.toLowerCase();
    return (
      url.includes('individualsignup') || accountType === 'individual' || accountType === 'donor'
    );
  }

  constructor() {
    if (!this.isIndividual) {
      const draft = this.auth.getOrganizationSignupDraft();
      if (draft) this.signupForm.patchValue(draft);
    }
    this.syncEinValidation();
    this.syncCodeValuesFromQuery();
    this.signupForm.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (this.submitted && this.signupForm.valid) this.submitted = false;
    });
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.syncEinValidation();
        this.syncCodeValuesFromQuery();
      });
  }

  onSubmit(): void {
    if (this.isSubmitting) return;
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.signupForm.markAllAsTouched();

    if (this.signupForm.invalid) {
      return;
    }

    const {
      username,
      email,
      ein,
      password,
      promoCode,
      referralCode,
      referralProgramCode,
      subscription,
      billingFrequency,
    } = this.signupForm.getRawValue();
    const requestUrl = this.router.url;
    const queryParams = { ...this.route.snapshot.queryParams };
    const accountType = this.isIndividual ? 'individual' : 'organization';
    const invitation = this.organizationInvitation;
    this.isSubmitting = true;

    if (accountType === 'organization') {
      this.auth.saveOrganizationSignupDraft({
        username,
        email,
        password,
        ein,
        subscription,
        billingFrequency,
        promoCode,
        referralCode,
        ...invitation,
      });
    }

    const request$: Observable<unknown> =
      accountType === 'individual'
        ? this.auth.registerIndividual({ username, email, password, referralProgramCode })
        : this.auth.registerOrganization({
            username,
            email,
            password,
            ein,
            subscription,
            billingFrequency,
            promoCode,
            referralCode,
            ...invitation,
          });

    request$
      .pipe(
        // Invalidate before a reused page receives the next route/account context.
        // Unsubscribing also prevents a late response from affecting a newer submission.
        takeUntil(
          this.router.events.pipe(
            filter((event) => event instanceof NavigationStart && event.url !== requestUrl),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isSubmitting = false;
          this.changeDetector.markForCheck();
        }),
      )
      .subscribe({
        next: (response) => {
          const result = response as { account_id?: unknown; status?: unknown } | null;
          if (result?.status === 'failed_ein') {
            this.signupForm.controls.password.reset();
            this.errorMessage = 'The EIN could not be verified. Choose how to continue.';
            void this.router.navigate(['/auth/eincheck'], {
              queryParams,
            });
            return;
          }
          if (typeof result?.account_id !== 'string' || !result.account_id.trim()) {
            this.errorMessage =
              'The server did not return an account ID. Do not create another account; sign in or contact support to recover verification.';
            return;
          }
          try {
            this.auth.prepareEmailVerification(result.account_id, accountType);
          } catch {
            this.errorMessage =
              'Unable to save verification context in this browser. Sign in to recover your account; do not repeat signup.';
            return;
          }
          this.signupForm.controls.password.reset();
          this.auth.clearOrganizationSignupDraft();
          if (accountType === 'organization' && invitation.communityId) {
            try {
              // Navigation hint only; accepting membership remains an explicit later action.
              localStorage.setItem('communityId', invitation.communityId);
            } catch {
              // Query parameters still carry the invitation if browser storage is unavailable.
            }
          }
          this.successMessage = 'Your account was created. Verify your email to continue.';
          void this.router.navigate(['/auth/emailverification'], {
            queryParams,
          });
        },
        error: (error: unknown) => {
          this.errorMessage = validationErrorMessage(
            error,
            'We could not create the account. Please confirm the information and try again.',
          );
        },
      });
  }

  private syncEinValidation(): void {
    const einControl = this.signupForm.controls.ein;
    const usernameValidators = [Validators.required, Validators.pattern(/^\S+$/)];
    if (!this.isIndividual) usernameValidators.push(Validators.maxLength(24));
    this.signupForm.controls.username.setValidators(usernameValidators);
    this.signupForm.controls.username.updateValueAndValidity();

    if (this.isIndividual) {
      einControl.clearValidators();
      einControl.setValue('');
    } else {
      einControl.setValidators([Validators.required, Validators.pattern(/^[0-9]{9}$/)]);
    }

    einControl.updateValueAndValidity();
  }

  private syncCodeValuesFromQuery(): void {
    if (this.isIndividual) {
      const referralProgramCode = this.query.getFirst(['REFPROG']).trim();
      if (referralProgramCode && !this.signupForm.controls.referralProgramCode.value) {
        this.signupForm.controls.referralProgramCode.setValue(referralProgramCode);
      }
      this.signupForm.controls.promoCode.setValue('');
      this.signupForm.controls.referralCode.setValue('');
      this.signupForm.controls.subscription.setValue('start');
      this.signupForm.controls.billingFrequency.setValue('annually');
      return;
    }

    const promoCode = this.query.getFirst(['promo_code', 'promoCode', 'promocode']);
    const referralCode = this.query.getFirst(['referral_code', 'referralCode', 'referral', 'ref']);
    const subscription = this.query.getFirst(['subscription', 'plan']);
    const billingFrequency = this.query.getFirst(['billing_frequency', 'billingCycle']);

    if (promoCode && !this.signupForm.controls.promoCode.value) {
      this.signupForm.controls.promoCode.setValue(promoCode);
    }

    if (referralCode && !this.signupForm.controls.referralCode.value) {
      this.signupForm.controls.referralCode.setValue(referralCode);
    }

    if (subscription) {
      this.signupForm.controls.subscription.setValue(this.normalizeSubscription(subscription));
    }

    if (billingFrequency) {
      this.signupForm.controls.billingFrequency.setValue(
        this.normalizeBillingFrequency(billingFrequency),
      );
    }
  }

  get selectedSubscription(): string {
    return this.titleCase(this.signupForm.controls.subscription.value || 'start');
  }

  private get organizationInvitation(): {
    communityId?: string;
    emailId?: string;
    actionId?: string;
  } {
    const params = this.route.snapshot.queryParamMap;
    const communityId = params.get('communityid')?.trim();
    const emailId = params.get('emailid')?.trim();
    const actionId = params.get('actionid')?.trim();
    return {
      ...(communityId ? { communityId } : {}),
      ...(emailId ? { emailId } : {}),
      ...(actionId ? { actionId } : {}),
    };
  }

  get signupArtwork(): string {
    return this.isIndividual
      ? '/assets/web-source/onboarding/ind-register.png'
      : '/assets/web-source/onboarding/register-org.png';
  }

  get codeDialogTitle(): string {
    return this.codeDialog === 'promoCode'
      ? 'Promo Code'
      : this.codeDialog === 'referralCode'
        ? 'Referral Code'
        : 'Referral Program Code';
  }

  openCodeDialog(code: 'promoCode' | 'referralCode' | 'referralProgramCode'): void {
    this.codeDialog = code;
    this.codeApplyAttempted = false;
    this.codeForm.reset();
  }

  applyCode(): void {
    this.codeApplyAttempted = true;
    this.codeForm.markAllAsTouched();
    if (this.codeForm.invalid || !this.codeDialog) return;
    const value = this.codeForm.controls.code.value.trim();
    this.signupForm.controls[this.codeDialog].setValue(
      this.codeDialog === 'promoCode' ? value : value.toUpperCase(),
    );
    this.closeCodeDialog();
  }

  applyCodeFromKeyboard(event: Event): void {
    event.preventDefault();
    this.applyCode();
  }

  closeCodeDialog(): void {
    this.codeDialog = null;
    this.codeApplyAttempted = false;
    this.codeForm.reset();
  }

  cancelCodeDialog(): void {
    this.closeCodeDialog();
  }

  get selectedBillingFrequency(): string {
    return this.titleCase(this.signupForm.controls.billingFrequency.value || 'annually');
  }

  private normalizeSubscription(value: string): string {
    const normalized = value.trim().toLowerCase();
    return ['start', 'grow', 'impact'].includes(normalized) ? normalized : 'start';
  }

  private normalizeBillingFrequency(value: string): string {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'annual') return 'annually';
    return normalized === 'monthly' || normalized === 'annually' ? normalized : 'annually';
  }

  private titleCase(value: string): string {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : '';
  }
}
