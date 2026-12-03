import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { loadStripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';

@Component({
  selector: 'app-confirm-payment',
  templateUrl: './confirm-payment.component.html',
  styleUrl: './confirm-payment.component.css',
})
export class ConfirmPaymentComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly individual = inject(IndividualService);
  private active = true;
  readonly busy = signal(true);
  readonly success = signal(false);
  readonly error = signal('');

  async ngOnInit(): Promise<void> {
    const params = this.route.snapshot.paramMap;
    const intentId = params.get('intentid') ?? params.get('intentId');
    const secret = params.get('intentsecretkey');
    const transactionId = this.route.snapshot.queryParamMap.get('transactionid');
    try {
      if (!intentId || !secret || !transactionId)
        throw new Error('This payment confirmation link is incomplete.');
      const stripe = await loadStripe(appEnvironment.stripePublishableKey);
      if (!stripe) throw new Error('Unable to load payment confirmation.');
      if (!this.active) return;
      const result = await stripe.retrievePaymentIntent(secret);
      if (!this.active) return;
      if (result.error || !result.paymentIntent)
        throw new Error(result.error?.message || 'Unable to retrieve this payment.');
      if (result.paymentIntent.id !== intentId)
        throw new Error('This payment confirmation link does not match the payment.');
      const status = String(result.paymentIntent.status);
      if (status === 'succeeded') {
        this.success.set(true);
        return;
      }
      if (status === 'requires_action' || status === 'requires_source_action') {
        const action = await stripe.handleCardAction(secret);
        if (!this.active) return;
        if (action.error)
          throw new Error(action.error.message || 'Payment authentication was not completed.');
      } else if (status !== 'requires_confirmation') {
        throw new Error(
          status === 'processing'
            ? 'Your payment is still processing. Please check its status later.'
            : 'This payment could not be confirmed.',
        );
      }
      if (!this.active) return;
      const response = await firstValueFrom(
        this.individual.confirmPayment(transactionId, intentId),
      );
      if (!this.active) return;
      if (response.status !== 'succeeded') throw new Error('This payment could not be confirmed.');
      this.success.set(true);
    } catch (error) {
      if (this.active)
        this.error.set(error instanceof Error ? error.message : 'Unable to confirm this payment.');
    } finally {
      if (this.active) this.busy.set(false);
    }
  }

  ngOnDestroy(): void {
    this.active = false;
  }
}
