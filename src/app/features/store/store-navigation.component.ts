import { inject } from '@angular/core';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
@Component({
  selector: 'app-store-navigation',
  imports: [ChannelSupportNavigationComponent,RouterLink, ButtonModule],
  templateUrl: './store-navigation.component.html',
  styleUrl: './store-navigation.component.css',
})
export class StoreNavigationComponent {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly storeId = input('');
  readonly editor = input(false);
  readonly active = input('');
}
