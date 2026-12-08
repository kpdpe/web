import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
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
import { Subject, firstValueFrom, takeUntil } from 'rxjs';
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
  imports: [ButtonModule, DropDownListModule, GridModule, DialogModule, TextBoxModule],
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
  readonly reportOrganization = computed(() => this.organizationId() ?? this.sessions.organizationId());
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
  readonly availableCampaigns = computed(() =>
    this.campaigns().filter(campaign => Boolean(campaign.qrcode_id?.trim())),
  );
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
      const available = this.availableCampaigns();
      this.reset(available.some(item => item.qrcode_id === campaign) ? campaign : available[0]?.qrcode_id || '');
    });
    this.destroyRef.onDestroy(() => {
      this.generation++;
      this.cancelRequests.next();
      this.cancelRequests.complete();
    });
  }

  selectCampaign(event: { value?: string | number | boolean | null }): void {
    const campaign = String(event.value ?? '');
    if (!this.availableCampaigns().some(item => item.qrcode_id === campaign)) return;
    if (campaign !== this.selectedCampaignId()) this.reset(campaign);
  }

  private reset(campaign: string): void {
    this.generation++;
    this.cancelRequests.next();
    this.records.clear();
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
              !Array.isArray(row.additional_info),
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
        page.items.forEach((row) => this.records.set(row.transaction_id, row));
        this.completedCursors.add(requestedCursor);
        this.rows.set([...this.records.values()]);
        this.cursor.set(nextCursor);
        this.loaded.set(true);
        this.pagesLoaded.update((count) => count + 1);
        // Yield between batches so progress and campaign changes remain responsive.
        if (nextCursor) await new Promise((resolve) => setTimeout(resolve, 0));
        if (generation !== this.generation) return;
      } while (this.cursor());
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
