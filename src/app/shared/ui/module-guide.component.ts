import { GuideDialogComponent } from './guide-dialog.component';
import {
  EVENT_GUIDE_TOPICS,
  RAFFLE_GUIDE_TOPICS,
  AUCTION_GUIDE_TOPICS,
  CLASS_GUIDE_TOPICS,
} from './four-module-guide-topics';
import { Component, computed, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CAMPAIGN_GUIDE_TOPICS, HOME_GUIDE_TOPICS } from './module-guide-topics';
@Component({
  selector: 'app-module-guide',
  imports: [ButtonModule, GuideDialogComponent],
  templateUrl: './module-guide.component.html',
  styleUrl: './module-guide.component.css',
})
export class ModuleGuideComponent {
  readonly module = input<'campaign' | 'home' | 'event' | 'raffle' | 'auction' | 'class'>(
    'campaign',
  );
  readonly heading = computed(
    () =>
      'Guide Me — ' +
      {
        home: 'Home Page',
        campaign: 'Campaign',
        event: 'Event',
        raffle: 'Raffle',
        auction: 'Auction',
        class: 'Class / Workshop',
      }[this.module()],
  );
  readonly visible = signal(false);
  readonly selected = signal('');
  readonly topics = computed(
    () =>
      ({
        home: HOME_GUIDE_TOPICS,
        campaign: CAMPAIGN_GUIDE_TOPICS,
        event: EVENT_GUIDE_TOPICS,
        raffle: RAFFLE_GUIDE_TOPICS,
        auction: AUCTION_GUIDE_TOPICS,
        class: CLASS_GUIDE_TOPICS,
      })[this.module()],
  );
  readonly titles = computed(() => this.topics().map((topic) => topic.title));
  readonly topic = computed(
    () => this.topics().find((topic) => topic.title === this.selected()) ?? this.topics()[0],
  );
}
