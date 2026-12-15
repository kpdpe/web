import { of, throwError } from 'rxjs';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { Component, effect, inject, input, signal, ElementRef, viewChild, HostListener } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CampaignService } from '../../features/campaign/campaign.service';
import { normalizeTrustedResourceUrl, trustedResourceUrl } from '../security/trusted-resource-url';

@Component({
  selector: 'app-intake-preview',
  imports: [ButtonModule],
  templateUrl: './intake-preview.component.html',
  styleUrl: './intake-preview.component.css',
})
export class IntakePreviewComponent {
  private readonly campaigns = inject(CampaignService);
  private readonly support = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private readonly sanitizer = inject(DomSanitizer);
  readonly campaignId = input.required<string>();
  readonly revision = input(0);
  readonly draftSettings = input<Record<string, unknown> | null>(null);
  readonly frame = viewChild<ElementRef<HTMLIFrameElement>>('previewFrame');
  private readonly previewToken = crypto.randomUUID();
  private previewOrigin = '';

  @HostListener('window:message', ['$event'])
  onPreviewReady(event: MessageEvent): void {
    if (event.source === this.frame()?.nativeElement.contentWindow && event.origin === this.previewOrigin &&
        event.data?.type === 'giving-preview-ready' && event.data?.token === this.previewToken) this.sendDraft();
  }

  sendDraft(): void {
    const settings = this.draftSettings();
    if (!settings || !this.previewOrigin) return;
    this.frame()?.nativeElement.contentWindow?.postMessage({ type: 'giving-preview-settings',
      token: this.previewToken, settings }, this.previewOrigin);
  }
  readonly retry = signal(0);
  readonly previewUrl = signal<SafeResourceUrl | null>(null);
  readonly message = signal('');

  constructor() {
    effect(() => { this.draftSettings(); this.frame(); this.sendDraft(); });
    effect((onCleanup) => {
      const campaignId = this.campaignId();
      this.revision();
      this.retry();
      this.previewUrl.set(null);
      this.message.set(campaignId ? 'Loading donation preview…' : 'Select a campaign to preview.');
      if (!campaignId) return;
      const scope = this.support;
      const preview = scope
        ? scope.available && scope.value.record?.record_id === campaignId
          ? of(scope.value.record.public_url)
          : throwError(() => new Error('The support target changed.'))
        : this.campaigns.getQRCodeURL(campaignId);
      const subscription = preview.subscribe({
        next: (value) => {
          const normalized = normalizeTrustedResourceUrl(value);
          if (normalized === 'about:blank') {
            this.message.set('No donation preview link was returned. Save your intake settings and retry the preview.');
            return;
          }
          const url = new URL(normalized);
          this.previewOrigin = url.origin;
          url.searchParams.set('giving_preview_token', this.previewToken);
          url.searchParams.set('giving_preview_origin', window.location.origin);
          url.searchParams.set('timestamp', String(Date.now()));
          this.previewUrl.set(trustedResourceUrl(url.toString(), this.sanitizer));
          this.message.set('');
        },
        error: () => this.message.set('Unable to load the donation preview. Please retry.'),
      });
      onCleanup(() => subscription.unsubscribe());
    });
  }
}
