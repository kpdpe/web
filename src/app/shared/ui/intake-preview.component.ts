import { of, throwError } from 'rxjs';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { Component, effect, inject, input, signal } from '@angular/core';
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
  readonly retry = signal(0);
  readonly previewUrl = signal<SafeResourceUrl | null>(null);
  readonly message = signal('');

  constructor() {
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
