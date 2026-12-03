import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import { Component, Input, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
@Component({
  selector: 'app-event-order-navigation',
  imports: [RouterLink, RouterLinkActive, ButtonModule],
  styleUrl: './event-order-navigation.component.css',
  templateUrl: './event-order-navigation.component.html',
})
export class EventOrderNavigationComponent {
  readonly eventRoute = eventSupportNavigation();
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  @Input() ticketActive = false;
  @Input() eventId = '';
}
