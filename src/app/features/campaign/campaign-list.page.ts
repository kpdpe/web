import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue } from '../../shared/forms/value-conversion';
import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { CAMPAIGN_GUIDE_TOPICS } from '../../shared/ui/module-guide-topics';
import { compareGridDates, gridDateTimestamp } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import { Component, DestroyRef, ViewChild, inject, signal, effect, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Subject, catchError, finalize, firstValueFrom, switchMap, takeUntil } from 'rxjs';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { appEnvironment } from '../../core/config/app-environment';
import { validationErrorMessage } from '../../core/api/api-error';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { Campaign, CampaignService } from './campaign.service';

interface CampaignRow {
  readonly name: string;
  readonly description: string;
  readonly startDate: string;
  readonly createDate: Date | null;
  readonly goalAmount: number | null;
  readonly qrcodeId: string;
  readonly showCampaign: boolean;
}

@Component({
  selector: 'app-campaign-list-page',
  imports: [NonprofitDatePipe,
    ManagementBannerComponent,
    AccountWorkspaceHeaderComponent,
    GuideDialogComponent,
    TextBoxModule,
    GridModule,
    ButtonModule,
    RouterLink,
  ],
  providers: [ScreenZones, PageService, SearchService, SortService],
  templateUrl: './campaign-list.page.html',
  styleUrl: './campaign-list.page.css',
})
export class CampaignListPage {
  readonly compareGridDates = compareGridDates;
  @ViewChild('grid') private readonly grid?: GridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly campaignService = inject(CampaignService);
  private readonly router = inject(Router);
  private readonly assetDownloads = inject(AssetDownloadService);
  private readonly downloadDestroyRef = inject(DestroyRef);
  private readonly cancelDownloads = new Subject<void>();
  readonly downloadingPoster = signal(false);
  readonly guideVisible = signal(false);
  readonly guideTopics = CAMPAIGN_GUIDE_TOPICS;
  readonly deletingCampaign = signal(false);

  readonly campaigns = signal<readonly CampaignRow[]>([]);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'success' | 'error'>('info');
  readonly campaignListMenu = [
    { id: 'campaignlist', label: 'Campaigns', icon: PLATFORM_ICONS.campaigns },
  ];

  constructor() {
    effect((onCleanup) => {
      // Reading the shared session signal makes login/logout/context changes observable.
      organizationIdFor(this.sessions.session());
      const request = untracked(() => {
        this.cancelDownloads.next();
        this.campaigns.set([]);
        return this.loadCampaigns();
      });
      onCleanup(() => request?.unsubscribe());
    });
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  addCampaign(): void {
    void this.router.navigate(['/campaign/add']);
  }

  editCampaign(campaignId: string): void {
    if (!campaignId) {
      this.setStatus('error', 'Campaign id is missing.');
      return;
    }
    void this.router.navigate(['/campaign/edit', campaignId]);
  }

  async deleteCampaign(campaignId: string): Promise<void> {
    if (!campaignId || this.deletingCampaign()) {
      return;
    }
    const session = this.sessions.session();
    const organizationId = organizationIdFor(session);
    if (!organizationId) return;
    this.deletingCampaign.set(true);
    try {
      if (!(await confirmAction('Delete this campaign?'))) return;
      if (session !== this.sessions.session()) return;
      this.setStatus('info', 'Checking campaign transactions...');
      const transactionCount = await firstValueFrom(
        this.campaignService.getTransactionCount(organizationId, campaignId),
      );
      if (session !== this.sessions.session()) return;
      if (transactionCount > 0) {
        this.setStatus('error', 'You cannot delete a campaign that has donations.');
        return;
      }
      // The API must independently enforce ownership and deletion eligibility.
      await firstValueFrom(this.campaignService.deleteCampaign(campaignId));
      if (session !== this.sessions.session()) return;
      this.campaigns.update((campaigns) =>
        campaigns.filter((campaign) => campaign.qrcodeId !== campaignId),
      );
      this.setStatus('success', 'Campaign deleted successfully.');
      this.loadCampaigns(true);
    } catch (error) {
      if (session === this.sessions.session()) {
        this.setStatus('error', validationErrorMessage(error, 'Unable to delete campaign.'));
      }
    } finally {
      this.deletingCampaign.set(false);
    }
  }

  downloadPoster(campaignId: string): void {
    const session = this.sessions.session();
    if (!session || !organizationIdFor(session) || !campaignId) {
      this.setStatus('error', 'Campaign id is missing.');
      return;
    }

    this.cancelDownloads.next();
    this.downloadingPoster.set(true);
    this.setStatus('info', 'Preparing download...');
    this.campaignService
      .getSponsorPoster(campaignId, {
        account_id: session.accountId,
        message: '',
      })
      .pipe(
        switchMap((response) => {
          if (session !== this.sessions.session()) return EMPTY;
          if (response['email_notification'] === true) {
            this.setStatus('info', 'Sponsor poster has been sent to your email.');
            return EMPTY;
          }
          const url = response['poster_url'] ?? response['url'] ?? response['campaign_poster_url'];
          if (typeof url !== 'string' || !url.trim()) {
            throw new Error('The server did not return a poster download. Please retry.');
          }
          return this.assetDownloads.fetchBlob(url).pipe(
            catchError(() => {
              if (session !== this.sessions.session()) return EMPTY;
              this.assetDownloads.openFallback(url);
              this.setStatus('info', 'Opened the poster link. Use your browser to save the file.');
              return EMPTY;
            }),
          );
        }),
        takeUntil(this.cancelDownloads),
        takeUntilDestroyed(this.downloadDestroyRef),
        finalize(() => this.downloadingPoster.set(false)),
      )
      .subscribe({
        next: (blob) => {
          if (session !== this.sessions.session()) return;
          try {
            this.assetDownloads.save(blob, 'poster');
            this.setStatus('info', 'Download started.');
          } catch {
            this.setStatus('error', 'Unable to save this file. Please retry.');
          }
        },
        error: (error: unknown) => {
          if (session === this.sessions.session()) {
            this.setStatus('error', errorMessage(error, 'Unable to download poster.'));
          }
        },
      });
  }

  showCampaignPageLink(): boolean {
    return this.campaigns().some((campaign) => campaign.showCampaign);
  }

  organizationCampaignUrl(): string {
    const session = this.sessions.session();
    const organizationId = organizationIdFor(session);
    return `${appEnvironment.campaignSiteUrl}/home?organizationid=${encodeURIComponent(organizationId)}`;
  }

  private loadCampaigns(preserveStatus = false) {
    const session = this.sessions.session();
    const organizationId = organizationIdFor(session);

    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }

    if (!preserveStatus) {
      this.setStatus('info', 'Loading campaigns...');
    }
    return this.campaignService.getCampaigns(organizationId).subscribe({
      next: (campaigns) => {
        if (organizationIdFor(this.sessions.session()) !== organizationId) return;
        this.campaigns.set(
          arrayFromResponse<Campaign>(campaigns, 'campaigns').map((campaign) =>
            toCampaignRow(campaign),
          ),
        );
        if (!preserveStatus) {
          this.setStatus('info', this.campaigns().length ? '' : 'No campaigns to display.');
        }
      },
      error: (error: unknown) => {
        const message = errorMessage(error, 'Unable to load campaigns.');
        this.setStatus(
          'error',
          preserveStatus
            ? `Campaign was deleted, but the list could not be refreshed: ${message}`
            : message,
        );
      },
    });
  }

  private setStatus(type: 'info' | 'success' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function toCampaignRow(campaign: Campaign): CampaignRow {
  const hasTimeframe = campaign.has_target_timeframe === true;
  const campaignId = stringValue(
    [campaign.qrcode_id, campaign.campaign_id, campaign.id].find((value) => value?.trim()),
  ).trim();

  return {
    name: stringValue(campaign.name),
    description: stringValue(campaign.description),
    startDate: hasTimeframe ? formatDate(campaign.start_date) : '-',
    createDate: campaignCreateDate(campaign.create_date),
    goalAmount: campaign.has_target_goal === true ? numberOrNull(campaign.goal_amount) : null,
    qrcodeId: campaignId,
    showCampaign:
      campaign.show_campaign === true ||
      campaign.is_published === true ||
      campaign.published === true,
  };
}

function campaignCreateDate(value: unknown): Date | null {
  const timestamp = gridDateTimestamp(value);
  if (timestamp === null) return null;
  const date = new Date(timestamp);
  return date.getFullYear() >= 1900 ? date : null;
}

function formatDate(value: unknown): string {
  if (!value) {
    return '-';
  }
  const date = new Date(String(value).slice(0, 10) + "T00:00:00Z");
  if (Number.isNaN(date.getTime()) || date.getFullYear() < 1900) {
    return '-';
  }
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC', month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  }).format(date);
}

function numberOrNull(value: unknown): number | null {
  const parsed = Number(value ?? NaN);
  return Number.isFinite(parsed) ? parsed : null;
}

function arrayFromResponse<T>(response: unknown, key: string): T[] {
  if (Array.isArray(response)) return response as T[];
  const record =
    typeof response === 'object' && response !== null
      ? (response as Record<string, unknown>)
      : null;
  const keyed = record?.[key];
  if (Array.isArray(keyed)) return keyed as T[];
  const data = record?.['data'];
  if (Array.isArray(data)) return data as T[];
  const dataset = record?.['data_set'];
  return Array.isArray(dataset) ? (dataset as T[]) : [];
}

function errorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const message = (error as { readonly message?: unknown }).message;
    return typeof message === 'string' && message ? message : fallback;
  }
  return fallback;
}
