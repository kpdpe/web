import { acceptsNewPledges } from './pledge-eligibility';
import { Subscription, Observable, from, of, mergeMap, map, catchError, toArray, firstValueFrom } from 'rxjs';
import { calendarDate, recordValue } from '../../shared/forms/value-conversion';
import { SocialAttributionService } from '../../core/query-params/social-attribution.service';
import { validationErrorMessage } from '../../core/api/api-error';
import { Directive, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AuthSessionService,
  organizationIdFor,
  identityValue,
} from '../../core/auth/auth-session.service';
import { IndividualOrganizationRow, IndividualService } from './individual.service';
import { assertApiSuccess } from '../../core/api/api-response';
import { arrayFromApi } from '../reporting/reporting.service';
import { normalizeIntakeSettings } from '../../shared/intake-editor/intake-form';
import { intervalLabels } from '../../shared/intake-editor/donation-intervals';

interface FrequencyOption {
  readonly name: string;
  readonly value: string;
}

const recurringFrequencyOrder = [
  'weekly',
  'bi-weekly',
  '1st and 16th',
  'monthly',
  'quarterly',
  'annually',
  'daily',
] as const;
const recurringFrequencyOptions: readonly FrequencyOption[] = recurringFrequencyOrder.map(
  (value) => ({ name: intervalLabels[value], value }),
);

function frequencyValue(value: unknown): string {
  const rawValue =
    typeof value === 'string'
      ? value
      : typeof value === 'object' && value !== null
        ? String(
            (value as Record<string, unknown>)['value'] ??
              (value as Record<string, unknown>)['frequency'] ??
              (value as Record<string, unknown>)['name'] ??
              '',
          )
        : '';
  const normalized = rawValue.trim().toLowerCase().replace(/_/g, '-');
  return normalized === 'biweekly' ? 'bi-weekly' : normalized;
}

function configuredFrequencyValues(settings: Record<string, unknown>): unknown[] {
  const frequencies = settings['recurring_frequencies'];
  if (Array.isArray(frequencies) && frequencies.length) return frequencies;

  const configurations = settings['interval_configurations'];
  if (!Array.isArray(configurations)) return [];
  return configurations.flatMap((configuration: unknown) => {
    const interval = recordValue(configuration)?.['interval'];
    return typeof interval === 'string' ? [interval] : [];
  });
}

@Directive()
export class GivingSetupForm implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  private readonly socialAttribution = inject(SocialAttributionService);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly campaignDetails = signal<Record<string, any> | null>(null);
  readonly feeDetails = signal<Record<string, unknown> | null>(null);
  readonly walletRows = signal<
    Array<{
      id: string;
      name: string;
      account: string;
      accountType: string;
      status: string;
      ready: boolean;
    }>
  >([]);
  get paymentSourceQuery() {
    return {
      emailid: this.route.snapshot.queryParamMap.get('emailid'),
      actionid: this.route.snapshot.queryParamMap.get('actionid'),
      qrcode_id: this.form.controls.campaign.value,
      givingKind: this.form.controls.type.value,
      schedulePaymentId: this.route.snapshot.paramMap.get('schedulePaymentId'),
    };
  }

  readonly campaigns = signal<{ id: string; name: string }[]>([]);
  readonly organizations = signal<readonly IndividualOrganizationRow[]>([]);
  readonly selectingOrganization = signal(false);
  readonly organizationSearch = new FormBuilder().nonNullable.control('');
  readonly editing = Boolean(this.route.snapshot.paramMap.get('schedulePaymentId'));
  readonly detailsReady = signal(!this.editing);
  readonly frequencySettingsLoaded = signal(true);
  readonly frequencySettingsFailed = signal(false);
  private organizationSelection = 0;
  private campaignSelection = 0;
  private frequencyRequest = 0;
  readonly paymentSources = signal<{ id: string; name: string; type: string }[]>([]);
  readonly frequencies = signal<readonly FrequencyOption[]>(recurringFrequencyOptions);
  readonly form = new FormBuilder().group({
    campaign: ['', Validators.required],
    amount: [25, [Validators.required, Validators.min(1)]],
    date: [null as Date | null, Validators.required],
    frequency: ['', Validators.required],
    type: ['pledge'],
    paymentSource: ['', Validators.required],
    endDate: [null as Date | null],
    emailLink: [false],
    tipPercent: [0, [Validators.min(0), Validators.max(100)]],
    coverFees: [false],
  });
  private record: Record<string, unknown> = {};
  private cancelled = false;
  private paymentModeSubscription?: Subscription;

  needsPaymentSource(): boolean {
    return this.form.controls.type.value !== 'pledge' || String(this.form.controls.emailLink.value) !== 'true';
  }

  private syncPaymentSourceValidation(): void {
    this.form.controls.paymentSource.setValidators(this.needsPaymentSource() ? [Validators.required] : []);
    this.form.controls.paymentSource.updateValueAndValidity({ emitEvent: false });
    const recurring = this.form.controls.type.value === 'recurring';
    this.form.controls.frequency.setValidators(recurring ? [Validators.required] : []);
    this.form.controls.frequency.updateValueAndValidity({ emitEvent: false });
  }

  ngOnInit(): void {
    const session = this.sessions.session();
    if (!session) {
      this.error.set('Please sign in to set up a donation.');
      return;
    }
    const recurring = this.route.snapshot.routeConfig?.path?.includes('recuringsetup') ?? false;
    this.form.controls.type.setValue(recurring ? 'recurring' : 'pledge');
    if (recurring && !this.editing) {
      this.frequencySettingsLoaded.set(false);
      this.frequencySettingsFailed.set(false);
      this.frequencies.set([]);
    }
    this.paymentModeSubscription?.unsubscribe();
    this.paymentModeSubscription = this.form.controls.emailLink.valueChanges.subscribe(() => this.syncPaymentSourceValidation());
    this.syncPaymentSourceValidation();
    const campaignId = this.route.snapshot.paramMap.get('campaignId');
    if (campaignId && campaignId !== 'new' && !this.editing) {
      this.individual.getGivingCampaign(campaignId).subscribe({
        next: (campaign) => {
          if (!this.isCampaignAvailable(campaign)) {
            this.error.set('This campaign is not accepting pledges.');
            return;
          }
          this.showCampaign(campaign);
          this.campaigns.set([
            { id: campaignId, name: String(campaign['campaign'] || campaign['name'] || '') },
          ]);
          this.form.controls.campaign.setValue(campaignId);
          this.loadRecurringFrequencies(campaignId);
        },
        error: () => this.error.set('Unable to load the campaign. Please try again.'),
      });
    } else if (!this.editing) {
      const organizationId =
        identityValue(this.route.snapshot.queryParamMap.get('organizationid')) ||
        organizationIdFor(session);
      if (!organizationId) {
        this.selectingOrganization.set(true);
        this.individual.getSupportedOrganizations(session).subscribe({
          next: (organizations) => {
            this.organizations.set(organizations);
            if (!organizations.length)
              this.error.set('Search for a nonprofit below to choose your organization.');
          },
          error: () => this.error.set('Unable to load organizations. Please retry.'),
        });
      } else
        this.individual.getOrganizationDashboardInfo(organizationId).subscribe({
          next: (result) => {
            if (!result) {
              this.error.set('Unable to load campaigns. Please try again.');
              return;
            }
            this.campaignOptions(arrayFromApi<Record<string, unknown>>(result, 'open_campaigns')).subscribe(options => {
              if (this.cancelled) return;
              this.campaigns.set(options);
              if (!options.length) this.error.set('No campaigns currently accept this donation type.');
            });
          },
          error: () => this.error.set('Unable to load campaigns. Please try again.'),
        });
    }
    this.individual.getWallet(session).subscribe({
      next: (wallet) => {
        if (!wallet) {
          this.error.set('Unable to load payment sources. Please try again.');
          return;
        }
        const sources: { id: string; name: string; type: string }[] = [];
        const walletRows: {
          id: string;
          name: string;
          account: string;
          accountType: string;
          status: string;
          ready: boolean;
        }[] = [];
        for (const [key, type, idField] of [
          ['charge_cards', 'charge_card', 'card_id'],
          ['bank_accounts', 'ach', 'bank_id'],
          ['paypal_commerce_paypal_accounts', 'paypal_commerce_paypal', 'payment_source_id'],
          ['paypal_commerce_venmo_accounts', 'paypal_commerce_venmo', 'payment_source_id'],
        ]) {
          for (const source of arrayFromApi<Record<string, unknown>>(wallet, key)) {
            const id = String(source[idField] || '').trim();
            const lastFour = source['last_four'] || source['last4'];
            const ready = String(source['status_state']).toLowerCase() === 'ready';
            walletRows.push({
              id,
              name: String(
                source['bank_name'] ||
                  source['brand_of_card'] ||
                  source['brand'] ||
                  (type === 'paypal_commerce_venmo' ? 'Venmo' : 'PayPal'),
              ),
              account: String(
                lastFour ? '•••• ' + lastFour : source['username'] || source['email'] || '',
              ),
              accountType: String(source['type_of_card'] || source['account_type'] || type),
              status: String(
                source['status_state'] ||
                  'No status returned; reopen the campaign or contact the organization',
              ),
              ready,
            });
            if (!ready) continue;
            if (id)
              sources.push({
                id,
                type,
                name:
                  String(
                    source['bank_name'] ||
                      source['brand_of_card'] ||
                      source['brand'] ||
                      source['username'] ||
                      source['email'] ||
                      type,
                  ) + (lastFour ? ' •••• ' + lastFour : ''),
              });
          }
        }
        this.paymentSources.set(sources);
        this.walletRows.set(walletRows);
      },
      error: () => this.error.set('Unable to load payment sources.'),
    });
    const id = this.route.snapshot.paramMap.get('schedulePaymentId');
    if (id) {
      this.busy.set(true);
      this.form.controls.type.disable();
      (recurring
        ? this.individual.getRecurringPayment(session, id)
        : this.individual.getPledgePayment(session, id)
      ).subscribe({
        next: (record) => {
          this.busy.set(false);
          if (
            !record ||
            Array.isArray(record) ||
            Number(record['Status'] ?? record['status']) >= 400
          ) {
            this.error.set('Unable to load the saved donation.');
            return;
          }
          this.record = record;
          // The saved association is authoritative; an old or incomplete link must not
          // move a pledge/schedule to another campaign when it is updated.
          const savedCampaignId = String(
            record[recurring ? 'target_source_id' : 'campaign_id'] || campaignId || '',
          ).trim();
          if (!savedCampaignId || savedCampaignId === 'new') {
            this.error.set('The saved donation is missing its campaign. Please contact support.');
            return;
          }
          // Restore the saved selection before the independent details request.
          // A slow or failed lookup must not hide the pledge's existing campaign.
          const savedCampaignName = String(
            record[recurring ? 'target_source_name' : 'campaign'] ||
              record['campaign'] ||
              savedCampaignId,
          ).trim();
          this.campaigns.set([{ id: savedCampaignId, name: savedCampaignName }]);
          this.form.controls.campaign.setValue(savedCampaignId);
          this.individual.getGivingCampaign(savedCampaignId).subscribe({
            next: (campaign) => {
              this.showCampaign(campaign);
              this.campaigns.set([
                {
                  id: savedCampaignId,
                  name: String(campaign['campaign'] || campaign['name'] || savedCampaignName),
                },
              ]);
              this.form.controls.campaign.setValue(savedCampaignId);
              this.detailsReady.set(true);
            },
            error: () =>
              this.error.set(
                'Unable to load the saved campaign. Please reopen this donation to retry.',
              ),
          });
          this.form.patchValue({
            emailLink: record['email_link'] === true || record['email_link'] === 'true',
            amount: Number(record['pledge_amount'] ?? record['amount']),
            date: this.calendarDate(record['due_date'] || record['start_date']),
            frequency: String(record['frequency'] || 'monthly').toLowerCase(),
            paymentSource: String(record['payment_source_id'] || '').trim(),
            endDate:
              record['end_date'] && !String(record['end_date']).startsWith('0001')
                ? this.calendarDate(record['end_date'])
                : null,
            tipPercent: Number(record['tip_percent'] || 0),
            coverFees: Boolean(record['payer_cover_fees']),
          });
        },
        error: () => {
          this.busy.set(false);
          this.error.set('Unable to load the saved donation.');
        },
      });
    }
  }

  selectCampaign(campaignId: string): void {
    if (this.editing) return;
    const selection = ++this.campaignSelection;
    this.campaignDetails.set(null);
    this.feeDetails.set(null);
    this.detailsReady.set(false);
    if (!campaignId) {
      this.frequencyRequest++;
      this.frequencies.set([]);
      this.frequencySettingsLoaded.set(true);
      this.frequencySettingsFailed.set(false);
      this.form.controls.frequency.setValue('');
      return;
    }
    this.error.set('');
    this.individual.getGivingCampaign(campaignId).subscribe({
      next: (campaign) => {
        if (this.cancelled || selection !== this.campaignSelection) return;
        if (!campaign?.['owner_id'] || !this.isCampaignAvailable(campaign)) {
          this.form.controls.campaign.reset('', { emitEvent: false });
          this.error.set('This campaign is not accepting pledges. Choose another campaign.');
          return;
        }
        this.showCampaign(campaign);
        this.loadRecurringFrequencies(campaignId, selection);
        this.detailsReady.set(true);
      },
      error: () => {
        if (this.cancelled || selection !== this.campaignSelection) return;
        this.error.set('Unable to load the selected campaign. Select it again to retry.');
      },
    });
  }

  private campaignOptions(rows: readonly Record<string, unknown>[]): Observable<{ id: string; name: string }[]> {
    return from(rows).pipe(
      mergeMap((row, index) => {
        const id = String(row['qrcode_id'] || row['campaign_id'] || row['id'] || '').trim();
        if (!id) return of(null);
        const details = this.form.controls.type.value === 'pledge' && !this.editing
          ? this.individual.getGivingCampaign(id) : of(row);
        return details.pipe(map(campaign => this.isCampaignAvailable(campaign)
          ? { index, id, name: String(campaign['campaign'] || campaign['name'] || row['campaign'] || '') } : null),
          catchError(() => of(null)));
      }, 6), toArray(),
      map(rows => rows.filter((row): row is { index: number; id: string; name: string } => row !== null)
        .sort((a, b) => a.index - b.index).map(({ id, name }) => ({ id, name }))),
    );
  }

  private isCampaignAvailable(campaign: Record<string, unknown>): boolean {
    if (this.editing || this.form.controls.type.value !== 'pledge') return true;
    return acceptsNewPledges(campaign);
  }

  private loadRecurringFrequencies(campaignId: string, selection?: number): void {
    if (this.form.controls.type.value !== 'recurring' || this.editing) return;
    const request = ++this.frequencyRequest;
    this.frequencySettingsLoaded.set(false);
    this.frequencySettingsFailed.set(false);
    this.frequencies.set([]);
    this.individual.getCampaignIntakeSettings(campaignId).subscribe({
      next: (response) => {
        if (
          this.cancelled ||
          request !== this.frequencyRequest ||
          (selection !== undefined && selection !== this.campaignSelection)
        ) {
          return;
        }
        const settings = normalizeIntakeSettings(response);
        const enabledValues = new Set(configuredFrequencyValues(settings).map(frequencyValue));
        const options = recurringFrequencyOptions.filter((option) =>
          enabledValues.has(option.value.toLowerCase()),
        );
        this.frequencies.set(options);
        const currentValue = frequencyValue(this.form.controls.frequency.value);
        const selectedValue = options.some((option) => option.value === currentValue)
          ? currentValue
          : options[0]?.value || '';
        this.form.controls.frequency.setValue(selectedValue);
        this.frequencySettingsLoaded.set(true);
        this.frequencySettingsFailed.set(false);
        if (!options.length) {
          this.error.set(
            'Recurring donations are not enabled for this campaign. Choose one-time giving or contact the organization.',
          );
        }
      },
      error: (error: unknown) => {
        if (
          this.cancelled ||
          request !== this.frequencyRequest ||
          (selection !== undefined && selection !== this.campaignSelection)
        ) {
          return;
        }
        this.frequencySettingsLoaded.set(true);
        this.frequencySettingsFailed.set(true);
        this.form.controls.frequency.setValue('');
        this.error.set(
          validationErrorMessage(
            error,
            'Unable to load the campaign donation settings. Please try again.',
          ),
        );
      },
    });
  }

  private showCampaign(campaign: Record<string, unknown>): void {
    this.campaignDetails.set(campaign);
    this.feeDetails.set(null);
    const organizationId = String(campaign['owner_id'] || '').trim();
    if (this.form.controls.type.value !== 'recurring' || !organizationId) return;
    this.individual.getGivingFees(organizationId).subscribe({
      next: (fees) => {
        if (!this.cancelled && this.campaignDetails() === campaign) this.feeDetails.set(fees);
      },
      error: () => {
        if (!this.cancelled && this.campaignDetails() === campaign) this.feeDetails.set(null);
      },
    });
  }

  processingFee(): number | null {
    const fees = this.feeDetails();
    if (!fees) return null;
    const type = this.paymentSources().find(
      (source) => (source?.id || '') === this.form.controls.paymentSource.value,
    )?.type;
    const feeKey = (
      {
        charge_card: 'charge_card_fee',
        ach: 'ach_fee',
        paypal_commerce_paypal: 'paypal_fee',
        paypal_commerce_venmo: 'venmo_fee',
      } as Record<string, string>
    )[type || 'charge_card'];
    if (!feeKey || (!fees[feeKey] && !fees['transaction_type_fee'])) return null;
    const amount = Number(this.form.controls.amount.value || 0);
    let total = 0;
    // Source CommonService: payment-method charges plus transaction fees/markup.
    for (const key of [feeKey, 'transaction_type_fee']) {
      const fee = fees[key] as Record<string, unknown> | undefined;
      for (const field of [
        'per_transaction_percent',
        'per_transaction_amount',
        ...(key === 'transaction_type_fee'
          ? ['per_transaction_markup_percent', 'per_transaction_markup_amount']
          : []),
      ]) {
        const value = Number(fee?.[field] || 0);
        if (value > 0) total += field.endsWith('percent') ? (amount * value) / 100 : value;
      }
    }
    return total;
  }

  private campaignDate(value: unknown): Date | null {
    const text = String(value || '').trim();
    if (!text || text.includes('0001')) return null;
    const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
    const legacy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
    if (!iso && !legacy) return null;
    const year = Number(iso ? iso[1] : legacy![3]);
    const month = Number(iso ? iso[2] : legacy![1]) - 1;
    const day = Number(iso ? iso[3] : legacy![2]);
    const date = new Date(year, month, day);
    return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day
      ? date
      : null;
  }

  private calendarDate(value: unknown): Date {
    return calendarDate(value, true);
  }

  searchOrganizations(): void {
    if (this.busy()) return;
    const keyword = this.organizationSearch.value.trim();
    if (keyword.length < 2) {
      this.error.set('Enter at least two characters of the nonprofit name.');
      return;
    }
    ++this.organizationSelection;
    this.campaigns.set([]);
    this.selectCampaign('');
    this.form.controls.campaign.reset('');
    this.busy.set(true);
    this.error.set('');
    this.individual.searchOrganizations('', '', keyword).subscribe({
      next: (organizations) => {
        if (this.cancelled) return;
        this.organizations.set(
          organizations.map((organization) => ({
            ...organization,
            organizationId: organization.organizationId || organization.ein,
          })),
        );
        this.busy.set(false);
        if (!organizations.length) this.error.set('No nonprofits matched your search.');
      },
      error: () => {
        this.busy.set(false);
        this.error.set('Unable to search nonprofits. Please retry.');
      },
    });
  }

  async selectOrganization(organizationId: string): Promise<void> {
    const selection = ++this.organizationSelection;
    this.campaigns.set([]);
    this.selectCampaign('');
    this.form.controls.campaign.reset('');
    this.error.set('');
    const organization = this.organizations().find(
      (item) => item.organizationId === organizationId,
    );
    if (!organization) return;
    this.busy.set(true);
    try {
      const campaigns = await this.individual.getDonationCampaigns(organization);
      if (this.cancelled || selection !== this.organizationSelection) return;
      const options = await firstValueFrom(this.campaignOptions(campaigns));
      if (this.cancelled || selection !== this.organizationSelection) return;
      this.campaigns.set(options);
      if (!this.campaigns().length)
        this.error.set('No open campaigns are available for this organization.');
    } catch {
      if (selection === this.organizationSelection)
        this.error.set('Unable to load campaigns. Please retry.');
    } finally {
      if (selection === this.organizationSelection) this.busy.set(false);
    }
  }

  ngOnDestroy(): void {
    this.paymentModeSubscription?.unsubscribe();
    this.cancelled = true;
  }

  cancel(): void {
    this.cancelled = true;
    void this.router.navigate([
      this.form.controls.type.value === 'recurring'
        ? '/individualdashboard/recurringdonations'
        : '/individualdashboard/pledgedonation',
    ]);
  }

  save(): void {
    if (this.busy() || !this.detailsReady()) return;
    this.syncPaymentSourceValidation();
    this.form.markAllAsTouched();
    const session = this.sessions.session();
    if (!session) {
      this.error.set('Please sign in to save your donation.');
      return;
    }
    const values = this.form.getRawValue();
    if (values.type === 'recurring' && !this.editing) {
      if (!this.frequencySettingsLoaded()) {
        this.error.set('Please wait for the campaign donation settings to load.');
        return;
      }
      if (this.frequencySettingsFailed()) return;
      if (!this.frequencies().some((option) => option.value === values.frequency)) {
        this.error.set(
          this.frequencies().length
            ? 'Select a recurring frequency enabled for this campaign.'
            : 'Recurring donations are not enabled for this campaign. Choose one-time giving or contact the organization.',
        );
        return;
      }
    }
    // Web displays an existing recurring start date as read-only.
    if (this.editing && values.type === 'recurring') {
      values.date = this.calendarDate(this.record['start_date']);
    }
    const manualPledge = !this.needsPaymentSource();
    values.emailLink = manualPledge;
    const source = manualPledge ? undefined : this.paymentSources().find((p) => p.id === values.paymentSource);
    if (this.form.invalid || (!manualPledge && !source) || !values.date || isNaN(values.date.getTime())) {
      this.error.set(
        manualPledge ? 'Select a campaign and pledge due date, and enter an amount of at least $1.' : 'Select a campaign, donation date and payment source, and enter an amount of at least $1.',
      );
      return;
    }
    if (values.endDate && !Number.isFinite(values.endDate.getTime())) {
      this.error.set('Enter a valid end date.');
      return;
    }
    if (values.endDate && values.endDate < values.date) {
      this.error.set('End date must be on or after the donation date.');
      return;
    }
    this.busy.set(true);
    this.error.set('');
    this.individual.getGivingCampaign(values.campaign!).subscribe({
      next: (campaign) => {
        if (this.cancelled) {
          this.busy.set(false);
          return;
        }
        if (!this.isCampaignAvailable(campaign)) {
          this.busy.set(false);
          this.error.set('This campaign is no longer accepting pledges. Choose another campaign.');
          return;
        }
        if (!campaign['owner_id']) {
          this.busy.set(false);
          this.error.set('The campaign is missing its organization. Please reload the campaign.');
          return;
        }
        const campaignStart = this.campaignDate(campaign['start_date']);
        const campaignEnd = this.campaignDate(campaign['end_date']);
        if (
          (!this.editing && campaignStart && values.date! < campaignStart) ||
          (values.type === 'recurring' &&
            values.endDate &&
            campaignEnd &&
            values.endDate > campaignEnd)
        ) {
          this.busy.set(false);
          this.error.set(
            'Choose donation dates within the campaign dates. Your changes have been kept.',
          );
          return;
        }
        const id = this.route.snapshot.paramMap.get('schedulePaymentId');
        const dateOnly = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
        const request =
          values.type === 'recurring'
            ? {
                account_id: session.accountId,
                schedule_payment: {
                  ...this.record,
                  ...(!this.editing ? this.socialAttribution.donationFields(values.campaign!) : {}),
                  ...(id ? { schedule_payment_id: id } : {}),
                  payer_account_id: session.accountId,
                  target_source_id: values.campaign,
                  start_date: dateOnly(values.date!),
                  end_date: values.endDate ? dateOnly(values.endDate) : '',
                  description: campaign['description'],
                  payment_source_id: (source?.id || ''),
                  payment_source_type: (source?.type || ''),
                  payment_source_name: (source?.name || ''),
                  amount: values.amount,
                  frequency: values.frequency,
                  tip_percent: values.tipPercent,
                  tip_amount: ((values.amount || 0) * (values.tipPercent || 0)) / 100,
                  schedule_type: 'user',
                  payer_cover_fees: values.coverFees,
                  payee_account_id: campaign['owner_id'],
                  payee_account_name: campaign['owner_name'],
                },
              }
            : {
                owner_account_id: session.accountId,
                contact_id: session.accountId,
                donor_pledge: {
                  ...this.record,
                  ...(!this.editing ? this.socialAttribution.donationFields(values.campaign!) : {}),
                  organization_id: campaign['owner_id'],
                  donor_contact_id: session.accountId,
                  campaign_id: values.campaign,
                  campaign: campaign['campaign'],
                  pledge_amount: values.amount,
                  due_date: values.date,
                  create_date: this.record['create_date'] || new Date(),
                  payment_source_id: (source?.id || ''),
                  payment_source_type: (source?.type || ''),
                  target_source_name: campaign['owner_name'],
                  email_link: values.emailLink,
                },
              };
        const emailId = this.route.snapshot.queryParamMap.get('emailid');
        const actionId = this.route.snapshot.queryParamMap.get('actionid');
        if (emailId && actionId) {
          // Web records the giving action independently of payment persistence.
          this.individual
            .recordGivingEmailAction(
              session,
              emailId,
              actionId,
              values.campaign!,
              values.type!,
              values.amount!,
            )
            .subscribe({
              error: () => {
                console.warn(
                  'Unable to record giving email attribution. Donation saving will continue.',
                );
              },
            });
        }
        const save$ =
          values.type === 'recurring'
            ? this.individual.saveRecurringPayment(session, id, request)
            : this.individual.savePledgePayment(session, id, request);
        save$.subscribe({
          next: (response) => {
            this.busy.set(false);
            let failed = false;
            let failureMessage = '';
            try {
              assertApiSuccess(response);
            } catch (error: unknown) {
              failed = true;
              failureMessage = validationErrorMessage(error, '');
            }
            if (
              failed ||
              response === null ||
              response['success'] === false ||
              Number(response['Status'] ?? response['status']) >= 400 ||
              response['errorMessage'] ||
              response['errorType']
            ) {
              this.error.set(
                failureMessage ||
                  'Unable to save your donation. Your changes have been kept. Please try again.',
              );
              return;
            }
            if (!this.cancelled) {
              this.cancelled = true;
              void this.router.navigate(
                [
                  values.type === 'recurring'
                    ? '/individualdashboard/recurringdonations'
                    : '/individualdashboard/pledgedonation',
                ],
                {
                  state: { givingSaved: true },
                },
              );
            }
          },
          error: (error: unknown) => {
            this.busy.set(false);
            this.error.set(
              validationErrorMessage(
                error,
                'Unable to save your donation. Your changes have been kept. Please try again.',
              ),
            );
          },
        });
      },
      error: () => {
        this.busy.set(false);
        this.error.set('Unable to load campaign details. Please try again.');
      },
    });
  }
}
