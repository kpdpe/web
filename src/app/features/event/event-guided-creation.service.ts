import { Injectable } from '@angular/core';
import { ChannelGuidedCreationService } from '../../shared/ui/channel-guided-creation.service';

/** Keep Event's existing page injection and direct-publish contract. */
@Injectable()
export class EventGuidedCreationService extends ChannelGuidedCreationService {
  constructor() {
    super('event');
  }
}
