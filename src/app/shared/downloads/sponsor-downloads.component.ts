import { ChannelDownloadNoticeComponent } from './channel-download-notice.component';
import { Component, Input, OnChanges, DestroyRef, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Subject, finalize, switchMap } from 'rxjs';
import { takeUntil } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorshipService } from '../sponsorship/sponsorship.service';
import { AssetDownloadService, fetchAssetWithFallback } from './asset-download.service';
import { DownloadCardComponent } from './download-card.component';
import { DownloadFallbackComponent } from './download-fallback.component';
import { downloadValue, safeDownloadUrl } from './download-response';

@Component({
  selector: 'app-sponsor-downloads',
  imports: [ChannelDownloadNoticeComponent, FormsModule, TextBoxModule, DownloadCardComponent, DownloadFallbackComponent],
  templateUrl: './sponsor-downloads.component.html',
  styleUrl: './sponsor-downloads.component.css',
})
export class SponsorDownloadsComponent implements OnChanges {
  @Input({ required: true }) campaignId = '';
  private readonly service = inject(SponsorshipService);
  private readonly assets = inject(AssetDownloadService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancel = new Subject<void>();
  readonly busy = signal(false);
  readonly error = signal('');
  readonly fallback = signal('');
  message = '';

  constructor() {
    effect(() => {
      this.sessions.session();
      this.reset();
    });
  }

  ngOnChanges(): void {
    this.reset();
  }

  private reset(): void {
    this.cancel.next();
    this.busy.set(false);
    this.error.set('');
    this.fallback.set('');
    this.message = '';
  }

  download(kind: 'poster' | 'qrcode'): void {
    if (this.busy() || !this.campaignId.trim()) return;
    this.busy.set(true);
    this.error.set('');
    this.fallback.set('');
    this.service
      .downloadTrackedSponsorCampaign(this.campaignId, kind, this.message)
      .pipe(
        switchMap((response) => {
          const url = safeDownloadUrl(downloadValue(response, kind));
          if (!url) throw new Error('The server did not return a download link.');
          return fetchAssetWithFallback(this.assets, url, {
            onFallback: (link) => this.fallback.set(link),

          });
        }),
        takeUntil(this.cancel),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (blob) => this.assets.save(blob, kind),
        error: () => this.error.set('Unable to prepare this download. Please retry.'),
      });
  }
}
