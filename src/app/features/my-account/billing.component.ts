import { isOrganizationAccount } from '../../core/auth/auth-session.service';
import { recordValue as record } from '../../shared/forms/value-conversion';
import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { Subject, finalize, takeUntil } from 'rxjs';
import {
  AuthSession,
  AuthSessionService,
  organizationIdFor,
} from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { MyAccountService, SubscriptionPlanUpdate } from './my-account.service';

type Plan = SubscriptionPlanUpdate['subscription'];
type Cycle = SubscriptionPlanUpdate['billing_cycle'];
interface PromoQuote {
  code: string;
  price: number;
  discount: number;
  description: string;
}
interface PlanConfirmation {
  session: AuthSession;
  response: Record<string, unknown>;
  plan: Plan;
  cycle: Cycle;
  price: number;
  quote: PromoQuote | null;
}

@Component({
  selector: 'app-billing',
  imports: [
    AccountWorkspaceHeaderComponent,
    CurrencyPipe,
    RouterLink,
    ReactiveFormsModule,
    ButtonModule,
    TextBoxModule,
    DialogModule,
  ],
  templateUrl: './billing.component.html',
  styleUrl: './billing.component.css',
})
export class BillingComponent {
  private readonly sessions = inject(AuthSessionService);
  private readonly accounts = inject(MyAccountService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancelContext = new Subject<void>();
  private readonly cancelPromo = new Subject<void>();
  private readonly reloadVersion = signal(0);
  readonly subscription = signal<Record<string, unknown> | null>(null);
  readonly current = computed(() => record(this.subscription()?.['current_subscription_info']));
  readonly cycle = signal<Cycle>('monthly');
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly checkingPromo = signal(false);
  readonly refreshRequired = signal(false);
  readonly message = signal('');
  readonly error = signal(false);
  readonly promoPlan = signal<Plan | null>(null);
  readonly quotes = signal<Partial<Record<Plan, PromoQuote>>>({});
  readonly confirmation = signal<PlanConfirmation | null>(null);
  readonly promoCode = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.maxLength(24)],
  });
  readonly plans: readonly {
    id: Plan;
    name: string;
    tagline: string;
    description: string;
  }[] = [
    {
      id: 'start',
      name: 'Start',
      tagline: 'Start simple',
      description: 'Perfect for small nonprofits launching their first campaign.',
    },
    {
      id: 'grow',
      name: 'Grow',
      tagline: 'Most Popular',
      description: 'For growing nonprofits ready to scale donor engagement.',
    },
    {
      id: 'impact',
      name: 'Impact',
      tagline: 'Enterprise Power',
      description: 'Enterprise-grade fundraising with advanced insights and AI.',
    },
  ];
  readonly features = [
    {
      label: 'Email Features',
      values: [
        'Basic Delivery Metrics',
        'Automated, Segmented, Scheduled',
        'AI-powered Assist + Advanced Automation',
      ],
    },
    {
      label: 'Fundraising Channels',
      values: [
        'Donations and peer-to-peer; events, raffles, auctions, classes, shops',
        'All Channels',
        'All Channels + Multichapter/Community Support',
      ],
    },
    {
      label: 'Reporting',
      values: [
        'Donation, Campaign, Donor Summaries',
        'Start + Donor Retention Reporting',
        'Advanced BI Analytics + Offline Export',
      ],
    },
    {
      label: 'Dashboards',
      values: ['Financial Overview', 'Start + Operational Dashboards', 'Advanced BI Dashboards'],
    },
    {
      label: 'AI Features',
      values: ['Not included', 'Not included', 'AI Monitoring + AI Email Assist'],
    },
    {
      label: 'White-label Branding',
      values: ['Not included', 'Not included', 'Custom Domain, No GGA Branding'],
    },
    {
      label: 'Multi-account Banking Support',
      values: ['Not included', 'Not included', 'Multiple Bank Accounts Per Org/Campaign'],
    },
    {
      label: 'Support',
      values: [
        '24×7 Standard',
        '24×7 Priority support',
        '24×7 Priority + Dedicated Success Manager',
      ],
    },
    { label: 'Donor Fee Cover', values: ['Optional', 'Optional', 'Optional'] },
  ];

  constructor() {
    effect((onCleanup) => {
      const session = this.sessions.session();
      const authenticated = this.sessions.isAuthenticated();
      this.reloadVersion();
      untracked(() => {
        this.cancelContext.next();
        this.cancelPromo.next();
        this.subscription.set(null);
        this.quotes.set({});
        this.confirmation.set(null);
        this.promoPlan.set(null);
        if (
          !authenticated ||
          !session ||
          !this.isOrganizationAccount(session) ||
          !organizationIdFor(session)
        ) {
          this.setMessage('Sign in with an organization account to manage billing.', true);
          return;
        }
        this.loadSubscription(session);
      });
      onCleanup(() => this.cancelContext.next());
    });
  }

  refresh(): void {
    if (!this.saving()) this.reloadVersion.update((value) => value + 1);
  }

  private loadSubscription(session: AuthSession): void {
    if (!this.isCurrent(session)) {
      this.setMessage('Sign in with an organization account to manage billing.', true);
      return;
    }
    this.loading.set(true);
    this.setMessage('Loading subscription plans...');
    this.accounts
      .getSubscription(session)
      .pipe(
        takeUntil(this.cancelContext),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (!this.isCurrent(session)) return;
          const value = record(response);
          this.subscription.set(value);
          const cycle = this.current()?.['billing_cycle'];
          if (cycle === 'monthly' || cycle === 'annually') this.cycle.set(cycle);
          this.refreshRequired.set(false);
          this.setMessage(
            this.current()
              ? ''
              : 'Current subscription details could not be loaded. Refresh billing status before changing plans.',
            !this.current(),
          );
        },
        error: () => {
          if (this.isCurrent(session))
            this.setMessage('Unable to load billing. Refresh to try again.', true);
        },
      });
  }

  price(plan: string, cycle: string = this.cycle()): number | null {
    const plans = record(this.subscription()?.['available_subscriptions']);
    return amount(record(record(plans?.[plan])?.['prices'])?.[cycle]);
  }

  allowance(plan: Plan, field: string): string {
    const plans = record(this.subscription()?.['available_subscriptions']);
    const value = amount(record(plans?.[plan])?.[field]);
    return value === null
      ? 'Not provided'
      : value >= Number.MAX_SAFE_INTEGER
        ? 'Unlimited'
        : value.toLocaleString('en-US');
  }

  unavailableReason(plan: Plan): string {
    if (this.loading()) return 'Loading prices';
    if (this.refreshRequired()) return 'Refresh billing status before trying again';
    const current = this.current();
    if (!current) return 'Refresh billing status to load your subscription';
    const currentPlan =
      typeof current['subscription'] === 'string' ? current['subscription'].toLowerCase() : '';
    if (plan === currentPlan) return 'Current plan';
    const currentCycle = current['billing_cycle'];
    if (currentCycle !== 'monthly' && currentCycle !== 'annually')
      return 'Billing cycle missing; refresh billing status';
    const price = this.price(plan);
    const currentPrice = this.price(currentPlan, currentCycle);
    if (price === null || currentPrice === null) return 'Price missing; refresh billing status';
    if (
      current['billing_id'] &&
      current['subscription_status'] !== 'canceled' &&
      currentCycle === 'annually' &&
      this.cycle() === 'monthly'
    )
      return 'Annual plans cannot switch to monthly';
    const comparablePrice =
      currentCycle === this.cycle()
        ? currentPrice
        : this.cycle() === 'annually'
          ? currentPrice * 12
          : currentPrice / 12;
    if (price <= comparablePrice) return 'This selection is not a higher-priced upgrade';
    if (
      typeof current['billing_id'] !== 'string' ||
      !(typeof current['create_date'] === 'string' || current['create_date'] === null)
    )
      return 'Billing details incomplete; refresh or contact support';
    return '';
  }

  switchCycle(cycle: Cycle): void {
    if (this.saving() || this.confirmation()) return;
    this.cancelPromo.next();
    this.promoPlan.set(null);
    this.quotes.set({});
    this.cycle.set(cycle);
  }

  openPromo(plan: Plan): void {
    if (this.saving() || this.confirmation() || this.unavailableReason(plan)) return;
    this.cancelPromo.next();
    this.promoCode.reset('');
    this.promoPlan.set(plan);
  }

  closePromo(): void {
    this.cancelPromo.next();
    this.promoPlan.set(null);
  }

  removePromo(plan: Plan): void {
    if (this.saving() || this.confirmation()) return;
    this.quotes.update((quotes) => ({ ...quotes, [plan]: undefined }));
  }

  applyPromo(): void {
    const session = this.sessions.session();
    const plan = this.promoPlan();
    const code = this.promoCode.value.trim();
    const cycle = this.cycle();
    if (
      !session ||
      !this.isCurrent(session) ||
      !plan ||
      this.checkingPromo() ||
      this.saving() ||
      this.unavailableReason(plan)
    )
      return;
    if (!code || code.length > 24) {
      this.promoCode.markAsTouched();
      this.setMessage('Enter a promo code of up to 24 characters.', true);
      return;
    }
    const price = this.price(plan)!;
    this.checkingPromo.set(true);
    this.accounts
      .checkSubscriptionPromoCode(session, code, price)
      .pipe(
        takeUntil(this.cancelPromo),
        takeUntil(this.cancelContext),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.checkingPromo.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (
            !this.isCurrent(session) ||
            this.cycle() !== cycle ||
            this.promoPlan() !== plan ||
            this.promoCode.value.trim() !== code
          )
            return;
          const discount = amount(response['discount_amount']);
          if (discount === null || discount <= 0 || discount > price) {
            this.setMessage('The promo response did not contain a valid discount quote.', true);
            return;
          }
          this.quotes.update((quotes) => ({
            ...quotes,
            [plan]: {
              code,
              price,
              discount,
              description:
                typeof response['promo_description'] === 'string'
                  ? response['promo_description']
                  : '',
            },
          }));
          this.closePromo();
          this.setMessage('Promo quote received. The discount is not guaranteed at billing.');
        },
        error: () => {
          if (this.isCurrent(session))
            this.setMessage(
              'Unable to validate this promo code. Check the code and try again.',
              true,
            );
        },
      });
  }

  requestPlanChange(plan: Plan): void {
    const session = this.sessions.session();
    const response = this.subscription();
    if (
      !session ||
      !this.isCurrent(session) ||
      !response ||
      this.saving() ||
      this.checkingPromo() ||
      this.confirmation() ||
      this.unavailableReason(plan)
    )
      return;
    this.closePromo();
    this.confirmation.set({
      session,
      response,
      plan,
      cycle: this.cycle(),
      price: this.price(plan)!,
      quote: this.quotes()[plan] ?? null,
    });
  }

  cancelPlanChange(): void {
    if (!this.saving()) this.confirmation.set(null);
  }

  confirmPlanChange(): void {
    const selection = this.confirmation();
    if (!selection || this.saving()) return;
    if (
      !this.isCurrent(selection.session) ||
      this.subscription() !== selection.response ||
      this.cycle() !== selection.cycle ||
      this.price(selection.plan) !== selection.price ||
      this.unavailableReason(selection.plan)
    ) {
      this.confirmation.set(null);
      this.setMessage('Billing context changed. Refresh and review your plan again.', true);
      return;
    }
    const current = this.current()!;
    this.saving.set(true);
    this.setMessage('Updating subscription...');
    this.accounts
      .updateSubscriptionPlan(
        selection.session,
        {
          create_date: current['create_date'] as string | null,
          subscription: selection.plan,
          billing_cycle: selection.cycle,
          billing_id: current['billing_id'] as string,
        },
        selection.quote?.code ?? '',
      )
      .pipe(
        takeUntil(this.cancelContext),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          if (!this.isCurrent(selection.session)) return;
          this.confirmation.set(null);
          this.refreshRequired.set(true);
          // PUT returns an acknowledgement, not the new subscription or charged amount.
          this.reloadVersion.update((value) => value + 1);
        },
        error: () => {
          if (!this.isCurrent(selection.session)) return;
          this.confirmation.set(null);
          this.refreshRequired.set(true);
          this.setMessage(
            'The subscription change could not be confirmed. Refresh billing status before trying again; a charge may already have been processed.',
            true,
          );
        },
      });
  }

  private isCurrent(session: AuthSession): boolean {
    return (
      !this.destroyRef.destroyed &&
      this.sessions.session() === session &&
      this.sessions.isAuthenticated() &&
      this.isOrganizationAccount(session) &&
      Boolean(organizationIdFor(session))
    );
  }

  private isOrganizationAccount(session: AuthSession): boolean {
    return isOrganizationAccount(session);
  }

  private setMessage(message: string, error = false): void {
    this.message.set(message);
    this.error.set(error);
  }
}

function amount(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}
