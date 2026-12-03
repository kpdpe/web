import { recordValue } from '../forms/value-conversion';
const record = (value: unknown): Record<string, unknown> => recordValue(value) || {};
export function recommendationImageData(data: Record<string, unknown>): Record<string, unknown> {
  const result = record(data['result']);
  const draft = record(data['draft'] || result['draft']);
  return { ...record(data['parameters']), ...record(result['parameters']), ...record(draft['extracted_parameters']),
    ...data, ...result, ...draft, ...record(data['recommended_values']), ...record(result['recommended_values']) };
}
export function isGeneratedArtwork(url: string): boolean {
  return Boolean(url) && !/default_[a-z]+_image|management-console\/|placeholder/i.test(url);
}
export function recommendationImageUrl(data: Record<string, unknown>): string {
  const value = recommendationImageData(data);
  const image = Array.isArray(value['images']) ? record(value['images'][0]) : {};
  return [value['image_url'], value['imageurl'], image['image_url']].map(url => String(url || '').trim()).find(isGeneratedArtwork) || '';
}
export function recommendationImageRequested(data: Record<string, unknown>): boolean {
  const value = recommendationImageData(data);
  if (value['generate_images'] === false || value['image_requested'] === false || String(value['image_status']).toLowerCase() === 'not_requested') return false;
  return Boolean(value['recommendation_id'] || value['image_prompt'] || value['image_status'] || value['generate_images'] || value['image_requested']);
}
export function recommendationImageFailed(status: unknown): boolean {
  return ['failed', 'error', 'timeout', 'timed_out', 'cancelled', 'skipped'].includes(String(status || '').toLowerCase());
}
export function isChannelPublishAction(action: Record<string, unknown>): boolean {
  const type = String(action['action_type'] || action['actionType'] || action['type'] || '').toLowerCase();
  return /^(publish_(campaign|event|raffle|auction|workshop|store)|approve_(campaign|event|raffle|auction|workshop|store)_draft)$/.test(type);
}
export function imagePublicationBlocked(data: Record<string, unknown>, ready: boolean): boolean {
  return recommendationImageRequested(data) && !recommendationImageFailed(recommendationImageData(data)['image_status']) && !ready;
}
export function defaultChannelImage(channel: string): string {
  if (channel === 'event') return '/assets/images/new-ui-image/event-placeholder.jpg';
  if (channel === 'raffle' || channel === 'auction') return `/assets/management-console/${channel === 'raffle' ? 'raffel' : channel}.webp`;
  const folder = channel === 'store' ? 'shop' : channel === 'workshop' ? 'class' : 'campaign';
  return `https://gany-content-145505076425.s3.amazonaws.com/00000000-0000-0000-0000-000000000000/image/${folder}/default_${folder}_image.png`;
}
