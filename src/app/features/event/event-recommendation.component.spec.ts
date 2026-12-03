vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { EventRecommendationComponent } from './event-recommendation.component';
import { eventRecommendationValues } from './event-recommendation.model';

describe('Shared Event recommendation editing', () => {
  let card: EventRecommendationComponent;
  beforeEach(() => {
    card = TestBed.runInInjectionContext(() => new EventRecommendationComponent());
  });
  it('stages changes until Update and discards Cancel', () => {
    const ticket = {
      name: 'General',
      description: 'One admission',
      price: 25,
      attendees_per_ticket: 1,
    };
    card.openEventEditor(ticket, 'ticket');
    card.eventEditForm.patchValue({ name: 'VIP', price: 50 });
    expect(ticket.name).toBe('General');
    card.closeEventEditor();
    expect(ticket.name).toBe('General');
    card.openEventEditor(ticket, 'ticket');
    card.eventEditForm.patchValue({ name: 'VIP', price: 50 });
    card.saveEventEditor();
    expect(ticket).toMatchObject({ name: 'VIP', price: 50 });
  });
  it('blocks invalid edits and blocks mutations while busy', () => {
    const event = {
      name: 'Dinner',
      description: 'Community dinner',
      fundraising_goal: 5000,
      event_date: '2030-12-01T18:00',
      event_location: 'Town Hall',
      tickets: [{ name: 'General' }],
    };
    card.openEventEditor(event, 'event');
    card.eventEditForm.patchValue({ event_location: '' });
    card.saveEventEditor();
    expect(event.event_location).toBe('Town Hall');
    expect(card.eventEditVisible()).toBe(true);
    card.closeEventEditor();
    card.busy = true;
    card.openEventEditor(event, 'event');
    card.removeEventItem(event, 'tickets', 0);
    expect(card.eventEditVisible()).toBe(false);
    expect(event.tickets.length).toBe(1);
  });
  it('preserves recommendation metadata and isolates editable values', () => {
    const source = {
      parameters: {},
      result: {
        recommended_values: {
          name: 'Dinner',
          tickets: [{ name: 'General', price: 20 }],
          sponsorships: [{ name: 'Gold', included_admissions: 4 }],
        },
      },
    };
    const event = eventRecommendationValues(source);
    card.removeEventItem(event, 'tickets', 0);
    expect(source.result.recommended_values.tickets.length).toBe(1);
    expect(event['sponsorships']).toEqual([{ name: 'Gold', included_admissions: 4 }]);
  });
  it('defaults association and saves a changed campaign only on Update', () => {
    const event: Record<string, any> = { name: 'Dinner', description: 'Community dinner', fundraising_goal: 5000, event_date: '2030-12-01T18:00', event_location: 'Town Hall' };
    card.openEventEditor(event, 'event');
    expect(card.campaignControl.value).toBe('__general_fund');
    card.campaignControl.setValue('food-drive');
    card.closeEventEditor();
    expect(event['campaign_id']).toBeUndefined();
    card.openEventEditor(event, 'event');
    card.campaignControl.setValue('food-drive');
    card.saveEventEditor();
    expect(event['campaign_id']).toBe('food-drive');
    card.openEventEditor(event, 'event');
    expect(card.campaignControl.value).toBe('food-drive');
  });

});
