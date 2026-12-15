import { campaignIntervals } from './campaign-giving-policy';
import { intervalLabels } from '../../shared/intake-editor/donation-intervals';
import { RecommendationImageComponent } from '../../shared/image-field/recommendation-image.component';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { numberValue } from '../../shared/forms/value-conversion';
import {
  campaignDrawing,
  campaignTiers,
  campaignGivingLabel,
  campaignReasons,
  CAMPAIGN_DRAWING,
  CampaignRecommendationValues,
} from './campaign-recommendation-display';

@Component({
  selector: 'app-campaign-recommendation-card',
  imports: [CurrencyPipe, ButtonModule, RecommendationImageComponent],
  templateUrl: './campaign-recommendation-card.component.html',
  styleUrl: './campaign-recommendation-card.component.css',
})
export class CampaignRecommendationCardComponent {
  @Input() pollGeneratedImage = true;
  @Input() imageRequested: boolean | null = null;
  @Input() imageGenerationStatus = '';
  @Output() readonly imageDefaulted = new EventEmitter<void>();
  @Output() readonly imageReadyChange = new EventEmitter<boolean>();
  @Input({ required: true }) campaign!: CampaignRecommendationValues;
  // Invalidates this card after asynchronous edits to the shared working copy.
  @Input() editRevision = 0;
  @Input() isDraft = false;
  @Input() showPublishNotice = false;
  @Input() busy = false;
  @Input() changed = false;
  @Input() imageUrl = '';
  @Input() storyEditable = false;
  @Output() readonly editDetails = new EventEmitter<void>();
  @Output() readonly addTier = new EventEmitter<string>();
  @Output() readonly editTier = new EventEmitter<CampaignRecommendationValues | undefined>();
  @Output() readonly deleteTier = new EventEmitter<CampaignRecommendationValues>();
  @Output() readonly imageLoaded = new EventEmitter<Event>();
  @Output() readonly imageFailed = new EventEmitter<void>();
  retainGeneratedImage(image: Record<string, unknown>): void {
    // Preserve asynchronously generated artwork for publication and the completion card.
    Object.assign(this.campaign, image);
  }
  readonly campaignIntervals = campaignIntervals;
  readonly intervalLabels = intervalLabels;
  readonly campaignDrawing = campaignDrawing;
  readonly campaignTiers = campaignTiers;
  readonly campaignGivingLabel = campaignGivingLabel;
  readonly campaignReasons = campaignReasons;
  readonly numberValue = numberValue;
}
