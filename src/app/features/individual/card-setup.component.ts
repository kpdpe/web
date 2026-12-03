import { Location } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  loadStripe,
  Stripe,
  StripeCardNumberElement,
  StripeCardExpiryElement,
  StripeCardCvcElement,
  SetupIntent,
} from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';

@Component({
  selector: 'app-card-setup',
  imports: [ReactiveFormsModule, ButtonModule, TextBoxModule],
  templateUrl: './card-setup.component.html',
  styleUrl: './card-setup.component.css',
})
export class CardSetupComponent implements AfterViewInit, OnDestroy {
  @ViewChild('numberHost') numberHost!: ElementRef<HTMLElement>;
  @ViewChild('expiryHost') expiryHost!: ElementRef<HTMLElement>;
  @ViewChild('cvcHost') cvcHost!: ElementRef<HTMLElement>;
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly route = inject(ActivatedRoute);
  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  readonly busy = signal(false);
  readonly ready = signal(false);
  readonly error = signal('');
  private stripe: Stripe | null = null;
  private card?: StripeCardNumberElement;
  private expiry?: StripeCardExpiryElement;
  private cvc?: StripeCardCvcElement;
  private wallet: Record<string, unknown> | null = null;
  private secret = '';
  private active = true;
  private confirmed?: SetupIntent;
  private persistenceAttempted = false;
  private setupAccountId = '';
  private complete = { number: false, expiry: false, cvc: false };
  async ngAfterViewInit(): Promise<void> {
    await this.initialize();
  }
  ngOnDestroy(): void {
    this.active = false;
    this.destroyFields();
  }
  private destroyFields(): void {
    this.card?.destroy();
    this.expiry?.destroy();
    this.cvc?.destroy();
    this.card = undefined;
    this.expiry = undefined;
    this.cvc = undefined;
  }
  async initialize(): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.ready.set(false);
    try {
      const session = this.sessions.session();
      if (!session) throw new Error('Please sign in to add a card.');
      this.setupAccountId = session.accountId;
      this.wallet = await firstValueFrom(this.individual.getWallet(session));
      if (!this.wallet?.['wallet_id']) throw new Error('Unable to load your wallet. Please retry.');
      const setup = await firstValueFrom(this.individual.getWalletSetup(session));
      this.secret = setup?.payload ? JSON.parse(setup.payload)?.card_client_secret || '' : '';
      if (!this.secret) throw new Error('Card setup is unavailable. Please retry.');
      this.stripe = await loadStripe(appEnvironment.stripePublishableKey);
      if (!this.stripe) throw new Error('Unable to load secure card entry. Please retry.');
      if (!this.active) return;
      if (session.accountId !== this.sessions.session()?.accountId) {
        throw new Error('Your signed-in account changed. Reopen Add Card before continuing.');
      }
      this.destroyFields();
      this.confirmed = undefined;
      this.persistenceAttempted = false;
      this.complete = { number: false, expiry: false, cvc: false };
      const elements = this.stripe.elements();
      const style = { base: { fontSize: '16px', color: '#142369' } };
      this.card = elements.create('cardNumber', {
        style,
        showIcon: true,
        placeholder: '1234 1234 1234 1234',
      });
      this.expiry = elements.create('cardExpiry', { style });
      this.cvc = elements.create('cardCvc', { style });
      this.card.on('change', (e) => {
        this.complete.number = e.complete;
        this.error.set(e.error?.message || '');
      });
      this.expiry.on('change', (e) => {
        this.complete.expiry = e.complete;
        this.error.set(e.error?.message || '');
      });
      this.cvc.on('change', (e) => {
        this.complete.cvc = e.complete;
        this.error.set(e.error?.message || '');
      });
      this.card.mount(this.numberHost.nativeElement);
      this.expiry.mount(this.expiryHost.nativeElement);
      this.cvc.mount(this.cvcHost.nativeElement);
      this.ready.set(true);
    } catch (error) {
      if (this.active)
        this.error.set(error instanceof Error ? error.message : 'Unable to initialize card entry.');
    } finally {
      if (this.active) this.busy.set(false);
    }
  }
  async save(): Promise<void> {
    if (this.busy() || !this.ready() || !this.stripe || !this.card) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    if (!this.confirmed && !Object.values(this.complete).every(Boolean)) {
      this.error.set('Complete the card number, expiration, and CVC.');
      return;
    }
    const session = this.sessions.session();
    if (!session || !this.wallet) return;
    if (
      (this.setupAccountId && this.setupAccountId !== session.accountId) ||
      (this.wallet['account_id'] && this.wallet['account_id'] !== session.accountId)
    ) {
      this.error.set('Your wallet does not match the signed-in account. Reopen Add Card.');
      return;
    }
    this.busy.set(true);
    this.error.set('');
    try {
      if (!this.confirmed) {
        const result = await this.stripe.confirmCardSetup(this.secret, {
          payment_method: {
            card: this.card,
            billing_details: { name: this.form.getRawValue().name.trim() },
          },
        });
        if (result.error) throw new Error(result.error.message || 'Card verification failed.');
        if (result.setupIntent?.status !== 'succeeded')
          throw new Error('Card setup is incomplete. Please try again.');
        this.confirmed = result.setupIntent;
      }
      if (!this.active) return;
      const walletId = String(this.wallet['wallet_id']);
      if (session.accountId !== this.sessions.session()?.accountId) {
        throw new Error('Your signed-in account changed. Reopen Add Card before continuing.');
      }
      if (!this.confirmed.payment_method) {
        throw new Error(
          'Card verification did not return a payment method. Reopen Add Card to retry.',
        );
      }
      // A lost HTTP response may follow a successful database write. Reconcile
      // the provider payment-method ID before retrying wallet persistence.
      if (this.persistenceAttempted) {
        const wallet = await firstValueFrom(this.individual.getWallet(session));
        if (
          !wallet ||
          String(wallet['wallet_id']) !== walletId ||
          (wallet['account_id'] && wallet['account_id'] !== session.accountId)
        ) {
          throw new Error(
            'Unable to verify whether the card was saved. Reload your wallet before retrying.',
          );
        }
        if (session.accountId !== this.sessions.session()?.accountId) {
          throw new Error('Your signed-in account changed. Reopen Add Card before continuing.');
        }
        const paymentMethod =
          typeof this.confirmed.payment_method === 'string'
            ? this.confirmed.payment_method
            : this.confirmed.payment_method.id;
        const cards = wallet['charge_cards'];
        if (
          Array.isArray(cards) &&
          cards.some((card) => card['payment_method_id'] === paymentMethod)
        ) {
          this.cancel();
          return;
        }
      }
      this.persistenceAttempted = true;
      const saved = await firstValueFrom(
        this.individual.addPaymentSource(walletId, {
          account_id: this.wallet['account_id'] || session.accountId,
          wallet_id: walletId,
          payment_method: 'charge_card',
          processor: 'stripe',
          payload: JSON.stringify(this.confirmed),
          signup: this.route.snapshot.queryParamMap.get('issignup') === 'true',
        }),
      );
      if (
        !saved ||
        saved['success'] === false ||
        Number(saved['Status'] ?? saved['status']) >= 400 ||
        saved['errorMessage'] ||
        saved['errorType']
      )
        throw new Error('Unable to save the verified card. Please retry Setup Card.');
      if (this.active) this.cancel();
    } catch (error) {
      if (this.active)
        this.error.set(error instanceof Error ? error.message : 'Unable to save card.');
    } finally {
      if (this.active) this.busy.set(false);
    }
  }
  cancel(): void {
    const individual = ['individual', 'user'].includes(
      this.sessions.session()?.accountType.toLowerCase() || '',
    );
    if (individual) {
      const query = this.route.snapshot.queryParamMap;
      const givingKind = query.get('givingKind');
      const selectedCampaign = query.get('qrcode_id');
      if (selectedCampaign && (givingKind === 'recurring' || givingKind === 'pledge')) {
        const commands = [
          givingKind === 'pledge' ? '/individual/pledgedonation' : '/individual/recuringsetup',
          selectedCampaign,
        ];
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
        /* No return context. */
      }
      if (campaignId) {
        void this.router.navigate(['/individual/recuringsetup', campaignId], {
          queryParams: {
            emailid: this.route.snapshot.queryParamMap.get('emailid'),
            actionid: this.route.snapshot.queryParamMap.get('actionid'),
          },
        });
        return;
      }
    }
    if (!individual && this.route.snapshot.queryParamMap.get('onboarding') === 'true') {
      void this.router.navigate(['/signup/stripe-verification'], {
        queryParams: { onboarding: true, ps: true },
        queryParamsHandling: 'merge',
      });
      return;
    }
    if (!individual) {
      this.location.back();
      return;
    }
    void this.router.navigateByUrl('/individualdashboard/settings');
  }
}
