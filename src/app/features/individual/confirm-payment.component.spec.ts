import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConfirmPaymentComponent } from './confirm-payment.component';
import { IndividualService } from './individual.service';

const stripe = vi.hoisted(() => ({ retrievePaymentIntent: vi.fn(), handleCardAction: vi.fn() }));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: vi.fn(async () => stripe) }));
function setup(transactionId = 'transaction') {
  const service = { confirmPayment: vi.fn(() => of({ status: 'succeeded' })) };
  TestBed.configureTestingModule({
    providers: [
      { provide: IndividualService, useValue: service },
      {
        provide: ActivatedRoute,
        useValue: {
          snapshot: {
            paramMap: convertToParamMap({ intentid: 'intent', intentsecretkey: 'test-secret' }),
            queryParamMap: convertToParamMap(transactionId ? { transactionid: transactionId } : {}),
          },
        },
      },
    ],
  });
  return { component: TestBed.runInInjectionContext(() => new ConfirmPaymentComponent()), service };
}
beforeEach(() => {
  vi.clearAllMocks();
  stripe.retrievePaymentIntent.mockResolvedValue({
    paymentIntent: { id: 'intent', status: 'requires_confirmation' },
  });
  stripe.handleCardAction.mockResolvedValue({
    paymentIntent: { id: 'intent', status: 'requires_confirmation' },
  });
});
describe('Source payment confirmation link', () => {
  it('does not post after leaving the page during Stripe retrieval', async () => {
    let complete!: (value: unknown) => void;
    stripe.retrievePaymentIntent.mockReturnValue(
      new Promise((resolve) => {
        complete = resolve;
      }),
    );
    const { component, service } = setup();
    const loading = component.ngOnInit();
    await Promise.resolve();
    component.ngOnDestroy();
    complete({ paymentIntent: { id: 'intent', status: 'requires_confirmation' } });
    await loading;
    expect(service.confirmPayment).not.toHaveBeenCalled();
  });

  it('reads lowercase source route parameters and posts the original transaction contract', async () => {
    const { component, service } = setup();
    await component.ngOnInit();
    expect(service.confirmPayment).toHaveBeenCalledWith('transaction', 'intent');
    expect(component.success()).toBe(true);
    expect(component.busy()).toBe(false);
  });
  it('does not reconfirm an already successful payment', async () => {
    stripe.retrievePaymentIntent.mockResolvedValue({
      paymentIntent: { id: 'intent', status: 'succeeded' },
    });
    const { component, service } = setup();
    await component.ngOnInit();
    expect(component.success()).toBe(true);
    expect(service.confirmPayment).not.toHaveBeenCalled();
  });
  it('handles card authentication before server confirmation', async () => {
    stripe.retrievePaymentIntent.mockResolvedValue({
      paymentIntent: { id: 'intent', status: 'requires_action' },
    });
    const { component, service } = setup();
    await component.ngOnInit();
    expect(stripe.handleCardAction).toHaveBeenCalledWith('test-secret');
    expect(service.confirmPayment).toHaveBeenCalledTimes(1);
  });
  it('does not post after card authentication fails', async () => {
    stripe.retrievePaymentIntent.mockResolvedValue({
      paymentIntent: { id: 'intent', status: 'requires_action' },
    });
    stripe.handleCardAction.mockResolvedValue({ error: { message: 'Authentication canceled' } });
    const { component, service } = setup();
    await component.ngOnInit();
    expect(component.error()).toBe('Authentication canceled');
    expect(service.confirmPayment).not.toHaveBeenCalled();
  });
  it('rejects incomplete links without contacting Stripe', async () => {
    const { component } = setup('');
    await component.ngOnInit();
    expect(stripe.retrievePaymentIntent).not.toHaveBeenCalled();
    expect(component.error()).toContain('incomplete');
  });
  it('rejects a mismatched payment intent', async () => {
    stripe.retrievePaymentIntent.mockResolvedValue({
      paymentIntent: { id: 'different', status: 'requires_confirmation' },
    });
    const { component, service } = setup();
    await component.ngOnInit();
    expect(component.error()).toContain('does not match');
    expect(service.confirmPayment).not.toHaveBeenCalled();
  });
});
