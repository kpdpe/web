import { stringValue } from '../../shared/forms/value-conversion';
import type { EventRecord } from './event.service';

export function findEventForPublicPage(
  events: readonly EventRecord[],
  selectedEventId: string,
): EventRecord | undefined {
  const availableEvents = events.filter(
    (event) =>
      Boolean(stringValue(event.event_id ?? event.id)) &&
      (event.open === true || Boolean(event.qrcode_id)),
  );
  const selectedEvent = availableEvents.find(
    (event) => stringValue(event.event_id ?? event.id) === selectedEventId,
  );
  return selectedEvent ?? availableEvents[0];
}

export function eventPublicPageUrl(
  campaignSiteUrl: string,
  organizationId: string,
  eventId: string,
): string {
  const baseUrl = campaignSiteUrl.replace(/\/$/, '');
  return `${baseUrl}/event/${encodeURIComponent(eventId)}?organizationid=${encodeURIComponent(organizationId)}`;
}
