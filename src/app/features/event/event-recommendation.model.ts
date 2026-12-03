import { recommendationImageData } from '../../shared/image-field/recommendation-image-policy';
import {
  recordValue,
  recordArray,
  numberValue,
  dateValue,
} from '../../shared/forms/value-conversion';
const recordData = (value: unknown): Record<string, unknown> => recordValue(value) ?? {};
const firstText = (...values: unknown[]): string =>
  values.map((value) => String(value ?? '').trim()).find(Boolean) ?? '';

/** Remove repeated AI options, retaining packages with any different business terms. */
export function uniqueSponsorshipPackages(value: unknown): Record<string, unknown>[] {
  const seen = new Set<string>();
  const canonical = (value: unknown): unknown => {
    if (typeof value === 'string') return value.trim().replace(/\s+/g, ' ').toLowerCase();
    if (Array.isArray(value)) return value.map(canonical);
    if (value && typeof value === 'object') return Object.fromEntries(
      Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => [key, canonical(item)]),
    );
    return value;
  };
  return recordArray(value).filter(item => {
    const name = String(item['name'] || '').replace(/\s*\(alternate\)\s*$/i, '').trim();
    if (!name) return true;
    const terms: Record<string, unknown> = { ...item, name };
    for (const key of ['display_order', 'sort_order', 'icon_url', 'image_url', 'imageurl']) delete terms[key];
    const key = JSON.stringify(canonical(terms));
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function eventRecommendationValues(data: unknown): Record<string, unknown> {
  const record = recordData(data);
  const result = recordData(record['result']);
  const draft = recordData(record['draft'] ?? result['draft']);
  // Merge the supported response shapes: empty metadata must not hide
  // populated recommendation or draft fields.
  const values: Record<string, unknown> = {
    ...recordData(record['parameters']),
    ...recordData(result['parameters']),
    ...result,
    ...draft,
    ...recordData(record['recommended_values']),
    ...recordData(result['recommended_values']),
  };
  const eventTypeIconUrl = firstText(
    values['event_type_icon_url'],
    values['event_type_image_url'],
    values['icon_url'],
    result['event_type_icon_url'],
    result['event_type_image_url'],
    result['icon_url'],
    record['event_type_icon_url'],
    record['event_type_image_url'],
    record['icon_url'],
  );
  const imageUrl = firstText(
    values['imageurl'],
    values['image_url'],
    result['imageurl'],
    result['image_url'],
    record['imageurl'],
    record['image_url'],
  );
  const displayValues =
    eventTypeIconUrl || imageUrl
      ? {
          ...values,
          event_type_icon_url: eventTypeIconUrl,
          imageurl: imageUrl,
          image_url: imageUrl,
        }
      : values;
  const copy = JSON.parse(JSON.stringify(displayValues)) as Record<string, unknown>;
  const imageData = recommendationImageData(record);
  for (const key of ['recommendation_id', 'image_status', 'image_requested', 'generate_images', 'images', 'image_prompt'])
    if (imageData[key] !== undefined) copy[key] = imageData[key];
  copy['name'] = firstText(copy['name'], copy['event_name']);
  delete copy['event_name'];
  if (Array.isArray(copy['sponsorships'])) copy['sponsorships'] = uniqueSponsorshipPackages(copy['sponsorships']);
  return copy;
}

/** Only require details that the existing Event publisher needs. */
export function eventPublishValidation(event: Record<string, unknown>): string {
  if (!String(event['name'] ?? '').trim() || !String(event['description'] ?? '').trim()) {
    return 'Add an event name and description before publishing.';
  }
  if (!dateValue(event['event_date'] ?? event['event_datetime'] ?? event['event_start_date'])) {
    return 'Set the event date before publishing.';
  }
  if (!String(event['event_location'] ?? event['location'] ?? event['venue'] ?? '').trim()) {
    return 'Set the event location before publishing.';
  }
  for (const key of ['tickets', 'sponsorships']) {
    if (
      recordArray(event[key]).some(
        (item) => !String(item['name'] ?? '').trim() || numberValue(item['price']) <= 0,
      )
    ) {
      return 'Review ticket and sponsorship names and prices before publishing.';
    }
  }
  return '';
}

