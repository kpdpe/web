import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { loadStripe, SetupIntent, Stripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';

interface PendingBankAccount {
  payment_method_id: string;
  bank_name: string;
  account_type: string;
  last_four: string;
  status_state: string;
  micro_deposit_verify_type: 'descriptor_code' | 'amounts';
  client_secret: string;
}

@Component({
  providers: [ScreenZones],
  selector: 'app-verify-bank-account',
  imports: [NonprofitDatePipe, ButtonModule, NumericTextBoxModule, TextBoxModule, ReactiveFormsModule],
  templateUrl: './verify-bank-account.component.html',
  styleUrl: './verify-bank-account.component.css',
})
export class VerifyBankAccountComponent implements OnInit, OnDestroy {
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private stripe: Stripe | null = null;
  private walletId = '';
  private accountId = '';
  private active = true;
  private completedIntent: SetupIntent | null = null;

  readonly bank = signal<PendingBankAccount | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly disabled = signal(true);
  readonly verificationExpiresAt = signal<Date | null>(null);
  readonly verificationState = signal<'required' | 'expired' | 'locked' | 'verified' | ''>('');
  readonly form = inject(FormBuilder).group({
    descriptorCode: [''],
    amount1: [null as number | null],
    amount2: [null as number | null],
  });

  async ngOnInit(): Promise<void> {
    this.busy.set(true);
    try {
      const session = this.sessions.session();
      const methodId = this.route.snapshot.paramMap.get('paymethodId');
      if (!session?.accountId || !methodId)
        throw new Error('Sign in and select a bank account to verify.');
      const wallet = await firstValueFrom(this.individual.getWallet(session));
      if (!this.active) return;
      this.walletId = String(wallet?.['wallet_id'] ?? '');
      this.accountId = String(wallet?.['account_id'] ?? session.accountId);
      if (!this.walletId || this.accountId !== session.accountId)
        throw new Error('Unable to load your wallet.');
      const banks = wallet?.['bank_accounts'] as PendingBankAccount[] | undefined;
      const bank = banks?.find(
        (item) => item.payment_method_id?.toLowerCase() === methodId.toLowerCase(),
      );
      if (
        !bank ||
        bank.status_state?.toLowerCase() !== 'pending' ||
        !['descriptor_code', 'amounts'].includes(bank.micro_deposit_verify_type) ||
        !bank.client_secret
      ) {
        throw new Error('This bank account is not awaiting micro-deposit verification.');
      }
      this.bank.set(bank);
      this.stripe = await loadStripe(appEnvironment.stripePublishableKey);
      if (!this.stripe) throw new Error('Unable to load bank verification. Please try again.');
      await this.refreshIntent();
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  ngOnDestroy(): void {
    this.active = false;
  }

  private async refreshIntent(): Promise<void> {
    const bank = this.bank();
    if (!this.stripe || !bank || !this.active) return;
    const { setupIntent, error } = await this.stripe.retrieveSetupIntent(bank.client_secret);
    if (!this.active) return;
    if (error || !setupIntent)
      throw new Error(error?.message || 'Unable to retrieve bank verification.');
    if (setupIntent.status === 'succeeded') {
      // A previous verification may have succeeded before the wallet save failed.
      this.completedIntent = setupIntent;
      this.verificationState.set('verified');
      this.disabled.set(false);
      return;
    }
    if (setupIntent.status === 'requires_payment_method') {
      this.disabled.set(true);
      this.verificationState.set(
        setupIntent.last_setup_error?.code ===
          'payment_method_microdeposit_verification_attempts_exceeded'
          ? 'locked'
          : '',
      );
      throw new Error(
        setupIntent.last_setup_error?.message || 'Please add the bank account again.',
      );
    }
    if (Date.now() > (setupIntent.created + 10 * 24 * 60 * 60) * 1000) {
      this.disabled.set(true);
      this.verificationState.set('expired');
      throw new Error(
        'The 10-day verification period has ended. Please add the bank account again.',
      );
    }
    this.verificationExpiresAt.set(new Date((setupIntent.created + 10 * 24 * 60 * 60) * 1000));
    this.verificationState.set('required');
    this.disabled.set(false);
  }

  async verify(): Promise<void> {
    const bank = this.bank();
    if (this.busy() || this.disabled() || !bank || !this.stripe || !this.active) return;
    if (this.sessions.session()?.accountId !== this.accountId) {
      this.disabled.set(true);
      this.error.set('Your account changed. Reopen bank verification from your wallet.');
      return;
    }
    const values = this.form.getRawValue();
    const descriptorCode = values.descriptorCode?.trim() ?? '';
    const amounts = [values.amount1, values.amount2];
    if (
      !this.completedIntent &&
      (bank.micro_deposit_verify_type === 'descriptor_code'
        ? !descriptorCode
        : amounts.some(
            (amount) => amount === null || !Number.isInteger(amount) || amount <= 0 || amount > 99,
          ))
    ) {
      this.error.set(
        bank.micro_deposit_verify_type === 'descriptor_code'
          ? 'Enter the descriptor code.'
          : 'Enter both micro-deposit amounts in cents (1–99).',
      );
      return;
    }
    this.busy.set(true);
    this.error.set('');
    try {
      if (!this.completedIntent) {
        const result = await this.stripe.verifyMicrodepositsForSetup(
          bank.client_secret,
          bank.micro_deposit_verify_type === 'descriptor_code'
            ? { descriptor_code: descriptorCode }
            : { amounts: [values.amount1!, values.amount2!] },
        );
        if (!this.active) return;
        if (result.error || result.setupIntent?.status !== 'succeeded') {
          await this.refreshIntent();
          throw new Error(
            result.error?.message || 'Bank verification is not complete. Please try again.',
          );
        }
        this.completedIntent = result.setupIntent;
      }
      if (!this.active || this.sessions.session()?.accountId !== this.accountId) return;
      const response = await firstValueFrom(
        this.individual.addPaymentSource(this.walletId, {
          account_id: this.accountId,
          wallet_id: this.walletId,
          payment_method: 'ach',
          payload: JSON.stringify(this.completedIntent),
        }),
      );
      if (!response)
        throw new Error('Bank verification succeeded, but saving failed. Please try again.');
      if (this.active) this.cancel();
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  cancel(): void {
    this.active = false;
    const individual = ['individual', 'user'].includes(
      this.sessions.session()?.accountType.toLowerCase() ?? '',
    );
    void this.router.navigate([individual ? '/individualdashboard/settings' : '/paymentsources']);
  }

  private showError(error: unknown): void {
    if (this.active)
      this.error.set(
        error instanceof Error ? error.message : 'Unable to verify this bank account.',
      );
  }
}
