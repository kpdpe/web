export { recommendationImageUrl as campaignImageUrl, isGeneratedArtwork as isCampaignArtwork,
  recommendationImageRequested as campaignImageRequested, recommendationImageFailed as campaignImageFailed,
  isChannelPublishAction as isCampaignPublishAction } from '../../shared/image-field/recommendation-image-policy';
import { defaultChannelImage } from '../../shared/image-field/recommendation-image-policy';
export const DEFAULT_CAMPAIGN_IMAGE = defaultChannelImage('campaign');
