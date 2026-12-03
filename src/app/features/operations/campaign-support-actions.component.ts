import { Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Subscription } from 'rxjs';
import { CampaignService } from '../campaign/campaign.service';
import { CampaignSupportContext } from './campaign-support.model';
import { confirmAction } from '../../shared/ui/confirm-action';
import { AssetDownloadService, fetchAssetWithFallback } from '../../shared/downloads/asset-download.service';
import { safeDownloadUrl } from '../../shared/downloads/download-response';

export interface CampaignPosterJob {
  readonly state?: string;
  readonly result?: string;
  readonly poster_url?: string;
  readonly after?: { poster_url?: string };
  readonly warning?: string;
}

@Component({
  selector: 'app-campaign-support-actions',
  imports: [RouterLink, ButtonModule],
  templateUrl: './campaign-support-actions.component.html',
  styleUrl: './campaign-support-actions.component.css',
})
export class CampaignSupportActionsComponent {
  readonly context = input.required<CampaignSupportContext>();
  private readonly campaigns = inject(CampaignService);
  private readonly downloads = inject(AssetDownloadService);
  private requests = new Subscription();
  private job = '';
  readonly state = signal('');
  readonly message = signal('');
  readonly poster = signal('');
  readonly downloading = signal(false);
  constructor() {
    effect(onCleanup => {
      const context = this.context();
      this.requests = new Subscription(); this.job = '';
      this.state.set(''); this.message.set(''); this.poster.set(context.record?.poster_url ?? '');
      this.downloading.set(false);
      onCleanup(() => this.requests.unsubscribe());
    });
  }
  validUrl(value: string | undefined): string { return safeDownloadUrl(value ?? ''); }
  async copyLink(): Promise<void> {
    const context = this.context(); const url = this.validUrl(context.record?.public_url);
    if (!url) return;
    try { await navigator.clipboard.writeText(url); if (this.context() === context) this.message.set('Link copied.'); }
    catch { if (this.context() === context) this.message.set('Unable to copy. Open the public page and copy its address.'); }
  }
  download(kind: 'poster' | 'qrcode'): void {
    const context = this.context();
    const url = kind === 'poster' ? this.poster() : context.record?.qrcode_url ?? '';
    if (!this.validUrl(url) || this.downloading()) return;
    this.downloading.set(true);
    this.requests.add(fetchAssetWithFallback(this.downloads, url, {
      isCurrent: () => this.context() === context,
      onFallback: () => this.message.set('The file opened in a new tab. Use your browser to save it.'),
    }).subscribe({
      next: blob => { if (this.context() === context) this.downloads.save(blob, kind); },
      error: () => { this.downloading.set(false); this.message.set('Unable to download this file. Retry.'); },
      complete: () => this.downloading.set(false),
    }));
  }
  async refreshPoster(): Promise<void> {
    if (['confirming', 'processing', 'unknown'].includes(this.state())) return;
    const context = this.context(); if (!context.record) return;
    this.state.set('confirming');
    const confirmed = await confirmAction('Refresh the poster using the latest saved campaign information?');
    if (this.requests.closed || this.context() !== context) return;
    if (!confirmed) { this.state.set(''); return; }
    this.job = crypto.randomUUID(); this.state.set('processing');
    this.message.set('Refreshing the poster from the latest saved information…');
    this.requests.add(this.campaigns.refreshPlatformCampaignPoster(context, this.job).subscribe({
      next: job => this.applyJob(job),
      error: () => { this.state.set('unknown'); this.message.set('The request did not return a confirmed result. Check its status before retrying.'); this.checkStatus(); },
    }));
  }
  checkStatus(): void {
    if (!this.job) return;
    this.requests.add(this.campaigns.getPlatformCampaignOperation(this.context(), this.job).subscribe({
      next: job => this.applyJob(job),
      error: () => { this.state.set('unknown'); this.message.set('Unable to confirm the refresh result. Check status again before starting another refresh.'); },
    }));
  }
  private applyJob(job: CampaignPosterJob): void {
    const state = job.state ?? job.result;
    if (state === 'completed') {
      const url = this.validUrl(job.poster_url ?? job.after?.poster_url);
      if (url) this.poster.set(url);
      this.state.set('completed'); this.message.set(job.warning || 'Poster refreshed successfully.');
    } else if (state === 'failed') {
      this.state.set('failed'); this.message.set('Poster refresh failed. The existing poster was preserved. You can retry.');
    } else if (state === 'expired') {
      this.state.set('failed'); this.message.set('The refresh lease expired without publication. You can retry.');
    } else {
      this.state.set('unknown'); this.message.set('The refresh is still processing. Check status again shortly.');
    }
  }
}
