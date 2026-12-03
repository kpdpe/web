import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { loadStripe, Stripe, SetupIntent, PaymentMethod } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';

@Component({
  selector: 'app-bank-setup',
  imports: [ButtonModule, TextBoxModule, ReactiveFormsModule],
  templateUrl: './bank-setup.component.html',
  styleUrl: './bank-setup.component.css',
})
export class BankSetupComponent implements OnInit, OnDestroy {
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private stripe: Stripe | null = null;
  private wallet: Record<string, unknown> | null = null;
  private walletOwner: AuthSession | null = null;
  private secret = '';
  private active = true;
  private saved = false;
  readonly busy = signal(false);
  readonly error = signal('');
  readonly step = signal(1);
  readonly bank = signal<PaymentMethod.UsBankAccount | null>(null);
  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
  });

  async ngOnInit(): Promise<void> {
    await this.initialize();
  }
  ngOnDestroy(): void {
    this.active = false;
  }
  private async initialize(): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      const session = this.sessions.session();
      if (!session) throw new Error('Please sign in to add a bank account.');
      this.walletOwner = session;
      this.wallet = await firstValueFrom(this.individual.getWallet(session));
      this.requireCurrentAccount();
      if (!this.wallet?.['wallet_id'])
        throw new Error('Unable to load your wallet. Please try again.');
      const setup = await firstValueFrom(this.individual.getWalletSetup(session));
      this.requireCurrentAccount();
      const payload = setup?.payload ? JSON.parse(setup.payload) : null;
      this.secret = payload?.bank_client_secret || '';
      if (!this.secret) throw new Error('Unable to initialize bank setup. Please try again.');
      this.stripe = await loadStripe(appEnvironment.stripePublishableKey);
      this.requireCurrentAccount();
      if (!this.stripe) throw new Error('Unable to load bank verification. Please try again.');
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }
  async continue(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.busy() || this.form.invalid || !this.active) return;
    if (!this.stripe || !this.secret) await this.initialize();
    if (!this.stripe || !this.secret || !this.active) return;
    this.busy.set(true);
    this.error.set('');
    try {
      this.requireCurrentAccount();
      const result =
        this.step() === 2
          ? await this.stripe.confirmUsBankAccountSetup(this.secret)
          : await this.stripe.collectBankAccountForSetup({
              clientSecret: this.secret,
              params: {
                payment_method_type: 'us_bank_account',
                payment_method_data: { billing_details: this.form.getRawValue() },
              },
              expand: ['payment_method'],
            });
      if (!this.active) return;
      this.requireCurrentAccount();
      if (result.error)
        throw new Error(result.error.message || 'Bank verification failed. Please try again.');
      const intent = result.setupIntent;
      if (!intent || intent.status === 'requires_payment_method')
        throw new Error(
          'Bank setup was canceled or incomplete. Please select a bank account to continue.',
        );
      if (intent.status === 'requires_confirmation') {
        const method = intent.payment_method;
        this.bank.set(typeof method === 'object' ? method?.us_bank_account || null : null);
        this.step.set(2);
      } else if (
        intent.status === 'succeeded' ||
        intent.next_action?.type === 'verify_with_microdeposits'
      ) {
        await this.save(intent);
      } else {
        throw new Error('Bank verification is not complete. Please try again.');
      }
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }
  private async save(intent: SetupIntent): Promise<void> {
    const session = this.walletOwner;
    if (!session || !this.wallet || !this.active || this.saved) return;
    this.requireCurrentAccount();
    const walletId = String(this.wallet['wallet_id']);
    const response = await firstValueFrom(
      this.individual.addPaymentSource(walletId, {
        account_id: this.wallet['account_id'] || session.accountId || session.organizationId,
        wallet_id: walletId,
        payment_method: 'ach',
        payload: JSON.stringify(intent),
        signup: this.route.snapshot.queryParamMap.get('issignup') === 'true',
      }),
    );
    if (!response) throw new Error('Unable to save your bank account. Please try again.');
    this.saved = true;
    if (!this.active) return;
    this.requireCurrentAccount();
    if (response['payment_method'] === 'ach' && response['payload']) {
      try {
        const bank = JSON.parse(String(response['payload']));
        await firstValueFrom(
          this.individual.updateDefaultPaymentSource(session, walletId, {
            default_payment_source: {
              wallet_id: walletId,
              payment_method_id: bank.payment_method_id,
              payment_source_type: 'ach',
              payment_source_id: bank.bank_id,
              status_state: bank.status_state,
            },
          }),
        );
      } catch {
        /* The bank is saved even if setting the default fails, as in Web. */
      }
    }
    if (!this.active) return;
    this.requireCurrentAccount();
    if (this.route.snapshot.queryParamMap.get('onboarding') === 'true') {
      this.active = false;
      void this.router.navigate(['/signup/stripe-verification'], {
        queryParams: { ...this.route.snapshot.queryParams, onboarding: 'true', ps: 'true' },
      });
    } else {
      this.cancel();
    }
  }
  cancel(): void {
    this.active = false;
    const session = this.sessions.session();
    if (['individual', 'user'].includes(session?.accountType.toLowerCase() || '')) {
      const query = this.route.snapshot.queryParamMap;
      const givingKind = query.get('givingKind');
      const selectedCampaign = query.get('qrcode_id');
      if (selectedCampaign && (givingKind === 'recurring' || givingKind === 'pledge')) {
        const commands = [givingKind === 'pledge' ? '/individual/pledgedonation' : '/individual/recuringsetup', selectedCampaign];
        const scheduleId = query.get('schedulePaymentId');
        if (scheduleId) commands.push(scheduleId);
        void this.router.navigate(commands, {
          queryParams: { emailid: query.get('emailid'), actionid: query.get('actionid') },
        });
        return;
      }

      let campaignId = '';
      try {
        campaignId =
          JSON.parse(localStorage.getItem('whitelabelrecurringdata') || 'null')?.campaignId || '';
      } catch {
        /* No saved return context. */
      }
      if (campaignId) {
        void this.router.navigate(['/individual/recuringsetup', campaignId], {
          queryParams: {
            emailid: this.route.snapshot.queryParamMap.get('emailid'),
            actionid: this.route.snapshot.queryParamMap.get('actionid'),
          },
        });
      } else {
        void this.router.navigate(['/individualdashboard/settings']);
      }
    } else if (this.route.snapshot.queryParamMap.get('onboarding') === 'true') {
      // The onboarding page rechecks server status; cancellation is not completion.
      void this.router.navigate(['/signup/account-onboarding'], {
        queryParams: this.route.snapshot.queryParams,
      });
    } else {
      void this.router.navigate(['/paymentsources']);
    }
  }
  private showError(error: unknown): void {
    if (this.active)
      this.error.set(
        error instanceof Error ? error.message : 'Unable to complete bank setup. Please try again.',
      );
  }
  private requireCurrentAccount(): void {
    const current = this.sessions.session();
    const owner = this.walletOwner;
    if (
      !this.active ||
      !owner ||
      !current ||
      current.accountId !== owner.accountId ||
      current.organizationId !== owner.organizationId ||
      current.accountType !== owner.accountType ||
      current.token !== owner.token
    ) {
      throw new Error('Your account changed. Reopen bank setup for the current account.');
    }
  }
}
