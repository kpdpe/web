import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { firstValueFrom } from 'rxjs';
import { CampaignService } from '../../features/campaign/campaign.service';
import { appEnvironment } from '../../core/config/app-environment';
import { arrayFromApi } from '../../core/api/api-response';

export interface IntakeBankAccount {
  readonly id?: string;
  readonly bank_name?: string;
  readonly last4?: string;
  readonly default?: boolean;
}
@Component({
  selector: 'app-intake-bank-account',
  imports: [ButtonModule, DropDownListModule],
  templateUrl: './intake-bank-account.component.html',
  styleUrl: './intake-bank-account.component.css',
})
export class IntakeBankAccountComponent {
  private readonly campaigns = inject(CampaignService);
  readonly organizationId = input.required<string>();
  readonly selected = input<IntakeBankAccount | null>(null);
  readonly selectedChange = output<IntakeBankAccount | null>();
  readonly accounts = signal<readonly IntakeBankAccount[]>([]);
  readonly busy = signal(false);
  readonly message = signal('');
  readonly fields = { text: 'label', value: 'id' };
  readonly options = computed(() =>
    this.accounts().map((account) => ({
      ...account,
      label: account.default
        ? 'Default'
        : [account.bank_name, account.last4 ? '•••• ' + account.last4 : '']
            .filter(Boolean)
            .join(' '),
    })),
  );
  constructor() {
    effect(() => {
      const organization = this.organizationId();
      if (organization) void this.load(organization);
    });
  }
  async load(organization = this.organizationId()): Promise<void> {
    try {
      const response = await firstValueFrom(this.campaigns.getExternalBankAccounts(organization));
      if (organization === this.organizationId())
        this.accounts.set(arrayFromApi<IntakeBankAccount>(response, 'accounts'));
    } catch {
      this.message.set('Unable to load bank accounts. Please retry.');
    }
  }
  select(id: string): void {
    const account = this.accounts().find((account) => account.id === id);
    if (account) this.selectedChange.emit(account);
  }
  async add(): Promise<void> {
    if (this.busy() || !this.organizationId()) return;
    const organization = this.organizationId();
    this.busy.set(true);
    this.message.set('');
    try {
      const { loadStripe } = await import('@stripe/stripe-js');
      const stripe = await loadStripe(appEnvironment.stripePublishableKey);
      if (!stripe) throw new Error('Stripe unavailable');
      const secret = await firstValueFrom(
        this.campaigns.createExternalBankAccountSession(organization),
      );
      if (typeof secret !== 'string' || !secret) throw new Error('Session unavailable');
      const result = await stripe.collectBankAccountToken({ clientSecret: secret });
      if (result.error) {
        this.message.set(result.error.message || 'Unable to connect bank account.');
        return;
      }
      if (!result.token?.id || organization !== this.organizationId()) return;
      await firstValueFrom(this.campaigns.attachExternalBankAccount(organization, result.token.id));
      await this.load(organization);
      this.message.set('Bank account added. Select it above and save the intake settings.');
    } catch {
      this.message.set('Unable to connect bank account. Please retry.');
    } finally {
      this.busy.set(false);
    }
  }
}
