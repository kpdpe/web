import { Component, input, output, signal } from '@angular/core';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { appEnvironment } from '../../core/config/app-environment';
import { ResourceDocumentComponent } from '../resources/resource-document.component';
import { EditableResource } from '../../core/resource-center/resource-publishing.service';
import { MarketingSelection } from './marketing-emails.service';

export const starterHeadline = 'Discover what’s available for you';
export const starterIntroduction = 'We’ve put together information we think you’ll find helpful. Click below to explore.';
export const starterButton = 'Explore more';

export function marketingLandingUrl(contentId: string, apiBaseUrl: string): string {
  const site = /\/prod\/?$/.test(apiBaseUrl)
    ? 'https://gogiveanywhere.com' : 'https://stage.gogiveanywhere.com';
  return `${site}/resources/view?resourceId=${encodeURIComponent(contentId)}`;
}

@Component({
  selector: 'app-marketing-link-preview',
  imports: [TabModule, ButtonModule, ResourceDocumentComponent],
  templateUrl: './marketing-link-preview.component.html',
  styleUrl: './marketing-link-preview.component.css',
})
export class MarketingLinkPreviewComponent {
  readonly selection = input.required<MarketingSelection>();
  readonly signature = input('');
  readonly destination = input<EditableResource | null>(null);
  readonly loading = input(false);
  readonly error = input('');
  readonly hasSelection = input(false);
  readonly retry = output<void>();
  readonly emailHeader = { text: 'Email', iconCss: 'bi bi-envelope' };
  readonly pageHeader = { text: 'After clicking the button', iconCss: 'bi bi-box-arrow-up-right' };
  readonly selectedTab = signal(0);
  get headline(): string {
    return this.selection().headline ?? this.destination()?.title ?? starterHeadline;
  }
  get landingUrl(): string {
    const id = this.selection().resource_ids?.[0];
    if (!id) return '';
    if (this.destination()?.status !== 'published') {
      // Keep the authenticated preview on the editor's origin (including localhost).
      return `/resources/view?resourceId=${encodeURIComponent(id)}&preview=draft`;
    }
    return marketingLandingUrl(id, appEnvironment.apiBaseUrl);
  }
}
