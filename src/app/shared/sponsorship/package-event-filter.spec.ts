import { filterPackageEvents } from './package-event-filter';

describe('Sponsorship event channel filtering', () => {
  const events = ['event', 'ticket', 'Raffle', 'auction', 'other'].map(event_type => ({ event_type }));
  it('includes only ticket/event entries for ticket events', () => {
    expect(filterPackageEvents(events, 'event').map(event => event.event_type)).toEqual(['event', 'ticket']);
  });
  it('separates raffle and auction entries case-insensitively', () => {
    expect(filterPackageEvents(events, 'raffle')).toEqual([{ event_type: 'Raffle' }]);
    expect(filterPackageEvents(events, 'auction')).toEqual([{ event_type: 'auction' }]);
  });
  it('retains untyped legacy records from their channel-specific endpoint', () => {
    expect(filterPackageEvents([{ name: 'Legacy raffle' }], 'raffle')).toHaveLength(1);
  });
});
