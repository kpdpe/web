import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { PosterEditorComponent } from '../poster/poster-editor.component';
import { Component, Input, OnChanges, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, finalize, takeUntil } from 'rxjs';
import { CampaignService } from '../../features/campaign/campaign.service';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { QrDownloadComponent } from './qr-download.component';
import { ChannelDownloadNoticeComponent } from './channel-download-notice.component';
import { DownloadCardComponent } from './download-card.component';
import { CodeSnippetDialogComponent, DownloadSnippet } from './code-snippet-dialog.component';
import { downloadValue } from './download-response';

@Component({
  selector: 'app-channel-downloads',
  imports: [PosterEditorComponent, QrDownloadComponent, ChannelDownloadNoticeComponent, DownloadCardComponent, CodeSnippetDialogComponent],
  templateUrl: './channel-downloads.component.html',
  styleUrl: './channel-downloads.component.css',
})
export class ChannelDownloadsComponent implements OnChanges {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  @Input({ required: true }) channel: 'event' | 'class' | 'raffle' | 'auction' = 'event';
  @Input({ required: true }) downloadId = '';
  @Input() assetUrl = '';
  @Input() open: boolean | undefined;
  private readonly sessions = inject(AuthSessionService);
  private readonly campaigns = inject(CampaignService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancel = new Subject<void>();
  readonly busy = signal(false);
  readonly error = signal('');
  readonly snippet = signal<DownloadSnippet | null>(null);

  constructor() {
    effect(() => { this.sessions.session(); this.reset(); });
  }
  ngOnChanges(): void { this.reset(); }
  private reset(): void {
    this.cancel.next();
    this.busy.set(false);
    this.error.set('');
    this.snippet.set(null);
  }
  organizationId(): string { return (this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())) || ''; }
  get title(): string { return this.channel.charAt(0).toUpperCase() + this.channel.slice(1); }
  get activity(): string {
    if (this.channel === 'class') return 'registrations';
    if (this.channel === 'auction') return 'bids';
    return 'ticket purchases';
  }
  get downloadBlockImage(): string {
    return this.channel === 'auction'
      ? '/assets/channel-downloads/download-' + this.channel + '.png'
      : '/assets/web-source/images/new-ui-image/features/inner-sder/auction-ftr.png';
  }
  downloadBlock(): void {
    if (this.busy() || !this.downloadId || !this.organizationId()) return;
    const session = this.sessions.session();
    const id = this.downloadId;
    const type = this.channel + '_block';
    const current = () => session === this.sessions.session() && id === this.downloadId;
    this.busy.set(true);
    this.error.set('');
    this.campaigns.getOrganizationDownload(this.organizationId(), type, id)
      .pipe(takeUntil(this.cancel), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
      .subscribe({
        next: (response) => {
          if (!current()) return;
          try {
            const code = downloadValue(response, 'html');
            if (!code) throw new Error('The HTML block is unavailable. Please retry or contact support.');
            this.snippet.set({ code, filename: type });
          } catch (error) {
            this.error.set(error instanceof Error ? error.message : 'Unable to prepare the HTML block.');
          }
        },
        error: () => {
          if (current()) this.error.set('Unable to load the HTML block. Please retry.');
        },
      });
  }
}
