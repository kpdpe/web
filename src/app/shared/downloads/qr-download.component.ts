import { ChannelDownloadNoticeComponent } from './channel-download-notice.component';
import { Component, Input, OnChanges, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Observable, Subject, finalize, of, switchMap, takeUntil } from 'rxjs';
import { toCanvas } from 'qrcode';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../../features/campaign/campaign.service';
import { AssetDownloadService, fetchAssetWithFallback } from './asset-download.service';
import { DownloadCardComponent } from './download-card.component';
import { DownloadFallbackComponent } from './download-fallback.component';
import { downloadValue, safeDownloadUrl } from './download-response';

/** Downloads supplied QR assets, requests module QR assets, or encodes an existing public page URL. */
@Component({
  selector: 'app-qr-download',
  imports: [ChannelDownloadNoticeComponent, DownloadCardComponent, DownloadFallbackComponent],
  templateUrl: './qr-download.component.html',
  styleUrl: './qr-download.component.css',
})
export class QrDownloadComponent implements OnChanges {
  @Input() showNotice = true;
  @Input() channel = 'channel';
  @Input() activity = 'transactions';
  @Input() open: boolean | undefined;
  @Input() assetUrl = '';
  @Input() pageUrl = '';
  @Input() organizationId = '';
  @Input() downloadType = '';
  @Input() downloadId = '';
  @Input() description = 'Let supporters scan to open your page.';
  private readonly campaigns = inject(CampaignService);
  private readonly assets = inject(AssetDownloadService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancel = new Subject<void>();
  readonly busy = signal(false);
  readonly error = signal('');
  readonly fallback = signal('');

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
  }
  available(): boolean {
    return !!(
      safeDownloadUrl(this.assetUrl) ||
      safeDownloadUrl(this.pageUrl) ||
      (this.organizationId && this.downloadType && this.downloadId)
    );
  }
  download(): void {
    if (this.busy() || !this.available()) return;
    this.busy.set(true);
    this.error.set('');
    this.fallback.set('');
    let request: Observable<Blob>;
    if (!this.assetUrl && this.pageUrl) {
      const target = safeDownloadUrl(this.pageUrl);
      request = new Observable<Blob>((subscriber) => {
        const canvas = document.createElement('canvas');
        void toCanvas(canvas, target, { width: 1024, margin: 4, errorCorrectionLevel: 'M' })
          .then(() =>
            canvas.toBlob((blob) => {
              if (blob) {
                subscriber.next(blob);
                subscriber.complete();
              } else subscriber.error(new Error('Unable to create QR image.'));
            }, 'image/png'),
          )
          .catch((error) => subscriber.error(error));
      });
    } else {
      const response = this.assetUrl
        ? of(this.assetUrl)
        : this.campaigns.getOrganizationDownload(
            this.organizationId,
            this.downloadType.toLowerCase(),
            this.downloadId,
          );
      request = response.pipe(
        switchMap((value) => {
          const url = safeDownloadUrl(downloadValue(value, 'qrcode'));
          if (!url) throw new Error('No download link returned.');
          return fetchAssetWithFallback(this.assets, url, {
            onFallback: (link) => this.fallback.set(link),

          });
        }),
      );
    }
    request
      .pipe(
        takeUntil(this.cancel),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (blob) => this.assets.save(blob, 'qrcode'),
        error: () => this.error.set('Unable to prepare the QR code. Please retry.'),
      });
  }
}
