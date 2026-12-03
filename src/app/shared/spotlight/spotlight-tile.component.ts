import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SpotlightItem } from './spotlight.model';
import { normalizeTrustedResourceUrl, trustedResourceUrl } from '../security/trusted-resource-url';

@Component({
  selector: 'app-spotlight-tile',
  imports: [CurrencyPipe, ButtonModule],
  templateUrl: './spotlight-tile.component.html',
  styleUrl: './spotlight-tile.component.css',
})
export class SpotlightTileComponent {
  readonly item = input.required<SpotlightItem>();
  readonly category = input<'headline' | 'cause' | 'organization'>('cause');
  readonly showVideo = signal(false);
  private readonly sanitizer = inject(DomSanitizer);
  readonly videoUrl = computed(() => normalizeTrustedResourceUrl(this.item().video_url));
  readonly trustedVideo = computed(() => trustedResourceUrl(this.videoUrl(), this.sanitizer));
  readonly progress = computed(() =>
    Math.min(100, Math.max(0, Number(this.item().percent_goal) || 0)),
  );
  readonly title = computed(() =>
    this.category() === 'cause' ? this.item().campaign_name : this.item().headline_message,
  );

  toggleMedia(): void {
    this.showVideo.update((value) => !value);
  }
}
