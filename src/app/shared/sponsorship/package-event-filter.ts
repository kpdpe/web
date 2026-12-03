export type PackageEventChannel = 'event' | 'raffle' | 'auction';

/** Missing type is accepted only as the legacy type of the channel-specific endpoint. */
export function filterPackageEvents<T extends object>(events: readonly T[], channel: PackageEventChannel): T[] {
  return events.filter(event => {
    const raw = 'event_type' in event ? event.event_type : undefined;
    const type = String(raw ?? channel).trim().toLowerCase();
    return channel === 'event' ? type === 'event' || type === 'ticket' : type === channel;
  });
}
