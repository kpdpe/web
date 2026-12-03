import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

/** The Organization Management hero, shared without a second visual implementation. */
@Component({
  selector: 'app-management-banner',
  imports: [RouterLink, ButtonModule],
  templateUrl: './management-banner.component.html',
  styleUrl: './management-banner.component.css',
})
export class ManagementBannerComponent {
  readonly subtitle = input('');
  readonly sectionLabel = input('');
  readonly heading = input('Campaign');
  readonly suffix = input('Management');
  readonly title = computed(() => [this.heading(), this.suffix()].filter(Boolean).join(' '));
  readonly parentUrl = input('/dashboard');
  readonly parentLabel = input('Management Console');
  readonly image = input('/assets/management-console/campaign.webp');
  readonly icon = input('');
  readonly showGuide = input(false);
  readonly guideRequested = output<void>();
}

