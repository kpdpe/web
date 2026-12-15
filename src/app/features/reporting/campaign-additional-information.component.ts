import { normalizeIntakeSettings } from '../../shared/intake-editor/intake-form';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { storeDateToUtc } from '../store/store-date';
import { intakeRange } from './campaign-additional-information';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  untracked,
  DestroyRef,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridComponent, GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import {
  Subject,
  firstValueFrom,
  takeUntil,
  from,
  mergeMap,
  map,
  catchError,
  of,
  toArray,
} from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ReportCampaign, ReportingService } from './reporting.service';
import {
  additionalInformationLoadError,
  additionalInformationCsv,
  displayAnswer,
  donorIdentity,
  paymentStatus,
  matchesDonation,
  DonationInformation,
} from './campaign-additional-information';

type ReportPhase =
  | 'initializing'
  | 'ready-to-load'
  | 'loading'
  | 'ready'
  | 'exporting'
  | 'exported'
  | 'error'
  | 'empty';

@Component({
  selector: 'app-campaign-additional-information',
  imports: [
    DateRangePickerModule,
    ButtonModule,
    DropDownListModule,
    GridModule,
    DialogModule,
    TextBoxModule,
  ],
  providers: [PageService, SortService],
  templateUrl: './campaign-additional-information.component.html',
  styleUrl: './campaign-additional-information.component.css',
})
export class CampaignAdditionalInformationComponent {
  @ViewChild('donationsGrid') private donationsGrid?: GridComponent;
  readonly dateComparer = compareGridDates(() => this.donationsGrid, 'donation_date');
  readonly sortSettings = { columns: [{ field: 'donation_date', direction: 'Descending' }] };
  readonly timeZone = input('UTC');
  readonly organizationId = input<string | null>(null);
  readonly reportOrganization = computed(
    () => this.organizationId() ?? this.sessions.organizationId(),
  );
  readonly searchTerm = signal('');
  readonly donorIdentity = donorIdentity;
  readonly paymentStatus = paymentStatus;
  readonly filteredRows = computed(() =>
    this.answerRows().filter((row) => matchesDonation(row, this.searchTerm())),
  );
  readonly copyStatus = signal('');
  async copyTransaction(id: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(id);
      this.copyStatus.set('Transaction ID copied');
    } catch {
      this.copyStatus.set('Select the transaction ID to copy it.');
    }
  }
  openAnswers(row: DonationInformation): void {
    this.copyStatus.set('');
    this.selected.set(row);
  }
  formatAmount(row: DonationInformation): string {
    if (typeof row.amount !== 'number' || !Number.isFinite(row.amount)) return '—';
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: row.currency || 'USD',
      }).format(row.amount);
    } catch {
      return String(row.amount);
    }
  }
  formatDate(row: DonationInformation): string {
    if (!row.donation_date || !Number.isFinite(Date.parse(row.donation_date))) return '—';
    return new Intl.DateTimeFormat('en-US', {
      timeZone: this.timeZone(),
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(row.donation_date));
  }
  readonly discovering = signal(false);
  readonly settingsError = signal(false);
  readonly eligibleCampaigns = signal<ReportCampaign[]>([]);
  readonly availableCampaigns = this.eligibleCampaigns;
  readonly periods = [
    'All Dates',
    'Last 30 Days',
    'Last 90 Days',
    'This Year',
    'Last Year',
    'Custom Date Range',
  ];
  readonly period = signal('All Dates');
  readonly custom = signal<Date[]>([]);
  readonly total = signal<number | null>(null);
  readonly fieldCount = computed(
    () =>
      new Set(
        this.rows()
          .flatMap((r) => r.additional_info.map((a) => a.datafield_id || a.label))
          .filter(Boolean),
      ).size,
  );
  readonly complete = computed(() => this.loaded() && !this.cursor() && this.phase() !== 'loading');
  readonly kpis = computed(() => [
    {
      title: 'Total Donations',
      icon: 'database',
      value: this.complete() ? this.total() : null,
      help: 'Successful transactions in the financial report.',
    },
    {
      title: 'Donations with Responses',
      icon: 'clipboard-check',
      value: this.complete() ? this.answerRows().length : null,
      help: 'Distinct submissions with saved answers, including historical payment statuses.',
    },
    {
      title: 'Custom Fields',
      icon: 'list-check',
      value: this.complete() ? this.fieldCount() : null,
      help: 'Distinct saved field identifiers across all returned versions.',
    },
  ]);
  private bounds: Date[] = [];
  private readonly stopDiscovery = new Subject<void>();
  private discover(options: readonly ReportCampaign[], preferred: string) {
    this.stopDiscovery.next();
    this.settingsError.set(false);
    this.eligibleCampaigns.set([]);
    this.reset('');
    const candidates = options.filter(
      (c) => c.qrcode_id?.trim() && c.has_additional_information === true,
    );
    this.discovering.set(true);
    from(candidates)
      .pipe(
        mergeMap(
          (c) =>
            this.reporting.campaignIntake(c.qrcode_id!).pipe(
              map((response) => {
                const info = normalizeIntakeSettings(response)['additional_information'] as
                  | { enabled?: boolean; fields?: { enabled?: boolean; required?: boolean }[] }
                  | undefined;
                if (info?.enabled === false) return null;
                if (info?.enabled !== true || !Array.isArray(info.fields))
                  throw Error('Invalid intake settings');
                return info.fields.some(
                  (field) => field.enabled !== false && field.required === true,
                )
                  ? c
                  : null;
              }),
              catchError(() => {
                this.settingsError.set(true);
                return of(null);
              }),
            ),
          3,
        ),
        toArray(),
        takeUntil(this.stopDiscovery),
      )
      .subscribe((matches) => {
        const allowed = new Set(matches);
        const eligible = candidates.filter((c) => allowed.has(c));
        this.eligibleCampaigns.set(eligible);
        this.reset(
          eligible.some((c) => c.qrcode_id === preferred)
            ? preferred
            : eligible.length === 1
              ? eligible[0].qrcode_id!
              : '',
        );
        this.discovering.set(false);
      });
  }
  retrySettings() {
    this.discover(this.campaigns(), this.selectedCampaignId());
  }
  setPeriod(value: unknown) {
    if (!this.periods.includes(String(value)) || this.period() === value) return;
    this.period.set(String(value));
    this.reset(this.selectedCampaignId());
  }
  setDates(value: Date[] | null | undefined) {
    this.custom.set(value ?? []);
    this.reset(this.selectedCampaignId());
  }
  async apply() {
    if (this.busy() || !this.selectedCampaignId()) return;
    this.reset(this.selectedCampaignId());
    this.bounds = intakeRange(this.period(), this.custom(), this.timeZone());
    if (this.period() !== 'All Dates' && !this.bounds.length) {
      this.error.set('Choose a valid date range.');
      return;
    }
    await this.load();
  }
  private countDonations(generation: number) {
    const org = this.reportOrganization(),
      id = this.selectedCampaignId();
    if (!org || !id || !this.reporting.runSql) return;
    const quote = (v: string) => v.replaceAll("'", "''");
    const dates = this.bounds.length
      ? ` AND transactiondate >= '${storeDateToUtc(this.bounds[0], this.timeZone())}' AND transactiondate < '${storeDateToUtc(this.bounds[1], this.timeZone())}'`
      : '';
    const query = `SELECT COUNT(DISTINCT transactionid) AS gifts FROM transactionreport
      WHERE organizationid='${quote(org)}' AND campaignid='${quote(id)}' AND statusstate='success'${dates}`;
    this.reporting
      .runSql(query)
      .pipe(takeUntil(this.cancelRequests), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (r) => {
          const value = (r.data_set?.[0] as Record<string, unknown>)?.['gifts'];
          if (this.generation === generation && /^[0-9]+$/.test(String(value)))
            this.total.set(Number(value));
        },
        error: () => {
          if (this.generation === generation) this.total.set(null);
        },
      });
  }
  async prepareExport() {
    if (this.busy() || !this.selectedCampaignId()) return;
    if (!this.complete()) {
      const request = this.cursor() ? this.load() : this.apply();
      const revision = this.generation;
      await request;
      if (revision !== this.generation) return;
    }
    if (this.canExport()) await this.export();
  }

  readonly campaignId = input.required<string>();
  readonly campaigns = input<readonly ReportCampaign[]>([]);
  private readonly reporting = inject(ReportingService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancelRequests = new Subject<void>();
  private generation = 0;
  private readonly records = new Map<string, DonationInformation>();
  private readonly completedCursors = new Set<string>();
  readonly selectedCampaignId = signal('');
  readonly campaignFields = { text: 'campaign', value: 'qrcode_id' };
  readonly rows = signal<DonationInformation[]>([]);
  readonly answerRows = computed(() => this.rows().filter((row) => row.additional_info.length > 0));
  readonly selected = signal<DonationInformation | null>(null);
  readonly cursor = signal('');
  readonly loaded = signal(false);
  readonly pagesLoaded = signal(0);
  readonly phase = signal<ReportPhase>('initializing');
  readonly busy = computed(() => this.phase() === 'loading' || this.phase() === 'exporting');
  readonly error = signal('');
  readonly errorKind = signal<'load' | 'export'>('load');
  readonly canExport = computed(
    () => this.loaded() && !this.cursor() && !this.busy() && this.answerRows().length > 0,
  );
  readonly displayAnswer = displayAnswer;
  readonly statusLabel = computed(() => {
    switch (this.phase()) {
      case 'initializing':
        return 'Initializing report';
      case 'ready-to-load':
        return 'Ready to load';
      case 'loading':
        return 'Loading donations';
      case 'ready':
        return 'Report Ready';
      case 'exporting':
        return 'Exporting';
      case 'exported':
        return 'Export completed';
      case 'empty':
        return 'No additional information';
      default:
        return this.cursor() ? 'More records to load' : 'Report unavailable';
    }
  });

  constructor() {
    effect(() => {
      const campaign = this.campaignId();
      this.sessions.session();
      this.reportOrganization();
      const options = this.campaigns();
      this.timeZone();
      untracked(() => {
        this.period.set('All Dates');
        this.custom.set([]);
        this.discover(options, campaign);
      });
    });
    this.destroyRef.onDestroy(() => {
      this.stopDiscovery.next();
      this.stopDiscovery.complete();
      this.generation++;
      this.cancelRequests.next();
      this.cancelRequests.complete();
    });
  }

  selectCampaign(event: { value?: string | number | boolean | null }): void {
    const campaign = String(event.value ?? '');
    if (!this.availableCampaigns().some((item) => item.qrcode_id === campaign)) return;
    if (campaign !== this.selectedCampaignId()) this.reset(campaign);
  }

  private reset(campaign: string): void {
    this.generation++;
    this.cancelRequests.next();
    this.records.clear();
    this.bounds = [];
    this.total.set(null);
    this.completedCursors.clear();
    this.selectedCampaignId.set(campaign);
    this.rows.set([]);
    this.searchTerm.set('');
    this.copyStatus.set('');
    this.selected.set(null);
    this.cursor.set('');
    this.loaded.set(false);
    this.pagesLoaded.set(0);
    this.error.set('');
    this.errorKind.set('load');
    this.phase.set('ready-to-load');
  }

  async load(): Promise<void> {
    if (this.busy() || !this.selectedCampaignId() || (this.loaded() && !this.cursor())) return;
    const generation = this.generation;
    const campaign = this.selectedCampaignId();
    const organization = this.reportOrganization();
    this.phase.set('loading');
    this.error.set('');
    this.errorKind.set('load');
    try {
      // One request at a time. Retain each verified batch before requesting the next.
      do {
        const requestedCursor = this.cursor();
        const response = await firstValueFrom(
          this.reporting
            .getCampaignAdditionalInformation(campaign, requestedCursor)
            .pipe(takeUntil(this.cancelRequests), takeUntilDestroyed(this.destroyRef)),
        );
        if (generation !== this.generation) return;
        const page = response as { items?: DonationInformation[]; next_cursor?: string };
        if (
          !Array.isArray(page?.items) ||
          (page.next_cursor !== undefined && typeof page.next_cursor !== 'string') ||
          page.items.some(
            (row) =>
              !row ||
              typeof row.transaction_id !== 'string' ||
              !row.transaction_id ||
              row.campaign_id !== campaign ||
              row.account_id !== organization ||
              !Array.isArray(row.additional_info) ||
              row.additional_info.some((answer) => !answer || typeof answer !== 'object'),
          )
        ) {
          throw new Error(
            'The additional information report could not be verified. Please retry or contact support.',
          );
        }
        const nextCursor = page.next_cursor ?? '';
        if (
          nextCursor &&
          (nextCursor === requestedCursor || this.completedCursors.has(nextCursor))
        ) {
          throw new Error(
            'The reporting service returned a repeated page. Please retry or contact support.',
          );
        }
        const from = this.bounds.length
          ? Date.parse(storeDateToUtc(this.bounds[0], this.timeZone())!)
          : 0;
        const until = this.bounds.length
          ? Date.parse(storeDateToUtc(this.bounds[1], this.timeZone())!)
          : 0;
        for (const row of page.items) {
          const time = Date.parse(row.donation_date ?? '');
          if (this.bounds.length && !Number.isFinite(time))
            throw Error(
              'Some donation dates are unavailable. Choose All Dates to include those records.',
            );
          if (!this.bounds.length || (time >= from && time < until))
            this.records.set(row.transaction_id, row);
        }
        this.completedCursors.add(requestedCursor);
        this.rows.set([...this.records.values()]);
        this.cursor.set(nextCursor);
        this.loaded.set(true);
        this.pagesLoaded.update((count) => count + 1);
        // Yield between batches so progress and campaign changes remain responsive.
        if (nextCursor) await new Promise((resolve) => setTimeout(resolve, 0));
        if (generation !== this.generation) return;
      } while (this.cursor());
      this.countDonations(generation);
      this.phase.set(this.answerRows().length ? 'ready' : 'empty');
    } catch (error) {
      if (generation !== this.generation) return;
      this.error.set(
        error instanceof HttpErrorResponse
          ? additionalInformationLoadError(
              error.status,
              error.error?.message ?? error.error?.Message ?? '',
            )
          : error instanceof Error
            ? error.message
            : 'Unable to load the report. Please retry.',
      );
      this.phase.set('error');
    }
  }

  async export(): Promise<void> {
    if (!this.canExport()) return;
    const generation = this.generation;
    this.phase.set('exporting');
    this.error.set('');
    this.errorKind.set('export');
    // Allow the browser to paint the exporting state before generating the CSV.
    await new Promise((resolve) => setTimeout(resolve, 0));
    if (generation !== this.generation) return;
    let url: string | undefined;
    try {
      url = URL.createObjectURL(
        new Blob([additionalInformationCsv(this.rows())], { type: 'text/csv;charset=utf-8' }),
      );
      const link = document.createElement('a');
      link.href = url;
      link.download = 'campaign-additional-information.csv';
      link.click();
      this.phase.set('exported');
    } catch {
      this.error.set(
        'Unable to prepare the CSV download. Your loaded report is preserved. Please retry exporting.',
      );
      this.phase.set('error');
    } finally {
      if (url) {
        const downloadUrl = url;
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      }
    }
  }
}
