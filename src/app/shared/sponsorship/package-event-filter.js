/** Missing type is accepted only as the legacy type of the channel-specific endpoint. */
export function filterPackageEvents(events, channel) {
    return events.filter(event => {
        const raw = 'event_type' in event ? event.event_type : undefined;
        const type = String(raw ?? channel).trim().toLowerCase();
        return channel === 'event' ? type === 'event' || type === 'ticket' : type === channel;
    });
}
