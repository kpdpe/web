vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { RaffleAuctionJourneyComponent } from './raffle-auction-journey.component';
describe('Raffle and Auction journey cards', () => {
  for (const channel of ['raffle', 'auction']) {
    function card(type = 'recommendation') {
      const component = new RaffleAuctionJourneyComponent();
      component.type = `${channel}_${type}`;
      component.data = {
        parameters: {},
        journey_instance_id: 'journey',
        conversation_id: 'conversation',
        result: {
          recommended_values: {
            name: 'Community',
            goal_amount: 5000,
            auction_type: 'silent',
            ticket_levels: [{ name: 'Single', quantity: 1, price: 10 }],
            prizes: [{ prize_id: 'p1', name: 'Basket', quantity: 1 }],
            items: [{ item_id: 'i1', name: 'Dinner', quantity: 1, bid_increment: 5 }],
            sponsorships: [{ name: 'Gold', price: 100, benefits: ['Logo'] }],
          },
          actions: [
            {
              action_type: `generate_${channel}_draft`,
              label: 'Create Draft',
              payload: { journey_instance_id: 'journey' },
            },
          ],
        },
      };
      component.ngOnChanges({ data: true });
      return component;
    }
    it(`${channel}: renders nested recommendation and preserves collections when creating a draft`, () => {
      const component = card();
      component.values['name'] = 'Updated';
      const emit = vi.spyOn(component.action, 'emit');
      component.submit(component.actions[0]);
      expect(emit).toHaveBeenCalledWith(
        expect.objectContaining({
          action_type: `generate_${channel}_draft`,
          payload: expect.objectContaining({
            journey_instance_id: 'journey',
            'channel-data-updates': expect.objectContaining({
              name: 'Updated',
              sponsorships: [{ name: 'Gold', price: 100, benefits: ['Logo'] }],
            }),
          }),
        }),
      );
      expect(component.data['result'].recommended_values.name).toBe('Community');
      component.undo();
      expect(component.values['name']).toBe('Community');
    });
    it(`${channel}: blocks approval of unsaved edits and duplicate actions while busy`, () => {
      const component = card('draft_review');
      const emit = vi.spyOn(component.action, 'emit');
      const approve = { action_type: `approve_${channel}_draft` };
      component.values['name'] = 'Edited';
      component.submit(approve);
      expect(emit).not.toHaveBeenCalled();
      component.undo();
      component.busy = true;
      component.submit(approve);
      expect(emit).not.toHaveBeenCalled();
      component.busy = false;
      component.submit(approve);
      expect(emit).toHaveBeenCalledOnce();
    });
    it(`${channel}: validates collections and preserves unsaved changes during polling`, () => {
      const component = card();
      const emit = vi.spyOn(component.action, 'emit');
      const key = channel === 'raffle' ? 'prizes' : 'items';
      component.add(key);
      component.submit(component.actions[0]);
      expect(emit).not.toHaveBeenCalled();
      component.values['name'] = 'Keep edits';
      component.ngOnChanges({ busy: true });
      expect(component.values['name']).toBe('Keep edits');
      component.remove(key, 1);
      component.submit(component.actions[0]);
      expect(emit).toHaveBeenCalledOnce();
    });
  }
});

describe('Class/workshop schedule editor', () => {
  it('sends structured schedule intent and uses organization timezone without generating iCal', () => {
    const component = new RaffleAuctionJourneyComponent();
    component.type = 'workshop_recommendation';
    component.data = {
      parameters: { organization_time_zone: 'America/Los_Angeles' },
      result: {
        recommended_values: {
          name: 'Class',
          time_zone: 'Europe/Paris',
          is_recurring: false,
          ticket_levels: [],
          session_outline: [],
          sponsorships: [],
        },
      },
    };
    component.ngOnChanges({ data: true });
    expect(component.values['time_zone']).toBe('America/Los_Angeles');
    component.setFrequency('WEEKLY');
    component.values['schedule_interval'] = 2;
    component.values['days_of_week'] = ['MO', 'WE'];
    component.setEnding('occurrence_count', 12);
    expect(component.values['recurrence_rule']).toBeUndefined();
    expect(component.values['schedule_edited']).toBe(true);
    component.setEnding('recurrence_end_date', '2027-12-31');
    expect(component.values['occurrence_count']).toBeNull();
    const emit = vi.spyOn(component.action, 'emit');
    component.submit({ action_type: 'generate_workshop_draft' });
    expect(emit).toHaveBeenCalledWith(
      expect.objectContaining({
        payload: expect.objectContaining({
          'channel-data-updates': expect.objectContaining({
            time_zone: 'America/Los_Angeles',
            is_recurring: true,
          }),
        }),
      }),
    );
    component.setFrequency('onetime');
    expect(component.values['recurrence_rule']).toBeNull();
  });
});

describe('Recommendation inline editing', () => {
  for (const channel of ['raffle', 'auction']) {
    it(`${channel}: cancels edits, preserves item identity, and submits updated inventory`, () => {
      const component = new RaffleAuctionJourneyComponent();
      component.type = `${channel}_recommendation`;
      const key = channel === 'raffle' ? 'prizes' : 'items';
      component.data = {
        parameters: {
          name: 'Community',
          goal_amount: 5000,
          [key]: [{ id: 'existing', name: 'Original', quantity: 1, bid_increment: 1 }],
        },
      };
      component.ngOnChanges({ data: true });
      component.openEditor(key, 0);
      component.editor!.values['name'] = 'Cancelled';
      component.cancelEditor();
      expect(component.rows(key)[0]['name']).toBe('Original');
      component.openEditor(key, 0);
      component.editor!.values['name'] = 'Updated';
      const emit = vi.spyOn(component.action, 'emit');
      component.submit({ action_type: `generate_${channel}_draft` });
      expect(emit).not.toHaveBeenCalled();
      component.saveEditor();
      expect(component.rows(key)[0]).toMatchObject({ id: 'existing', name: 'Updated' });
      component.submit({ action_type: `generate_${channel}_draft` });
      expect(emit.mock.calls[0]![0]!['payload']['channel-data-updates'][key][0].name).toBe(
        'Updated',
      );
      component.undo();
      expect(component.rows(key)[0]['name']).toBe('Original');
    });
    it(`${channel}: adds inventory to an empty recommendation without changing source data`, () => {
      const component = new RaffleAuctionJourneyComponent();
      component.type = `${channel}_recommendation`;
      component.data = { parameters: { name: 'Community', goal_amount: 100 } };
      component.ngOnChanges({ data: true });
      component.openEditor(component.inventoryKey);
      component.saveEditor();
      expect(component.editor).not.toBeNull();
      component.editor!.values['name'] = 'Donated item';
      component.saveEditor();
      expect(component.rows(component.inventoryKey)).toHaveLength(1);
      expect(component.data['parameters'][component.inventoryKey]).toBeUndefined();
    });
  }
});

describe('Class recommendation inline workflow', () => {
  function setup() {
    const component = new RaffleAuctionJourneyComponent();
    component.type = 'workshop_recommendation';
    component.data = {
      parameters: {
        name: 'Art class',
        organization_time_zone: 'America/Los_Angeles',
        is_recurring: true,
        recurrence_rule: 'FREQ=WEEKLY;INTERVAL=2;BYDAY=MO',
        session_outline: [{ section: 'Introduction', activity: 'Meet the instructor' }],
        ticket_levels: [],
      },
    };
    component.ngOnChanges({ data: true });
    return component;
  }
  it('cancels schedule edits and commits a one-time schedule with the trusted zone', () => {
    const component = setup();
    component.openEditor();
    component.setFrequency('onetime');
    expect(component.values['recurrence_rule']).toContain('WEEKLY');
    component.cancelEditor();
    expect(component.values['is_recurring']).toBe(true);
    component.openEditor();
    component.setFrequency('onetime');
    component.editor!.values['time_zone'] = 'Europe/Paris';
    component.saveEditor();
    expect(component.values['recurrence_rule']).toBeNull();
    expect(component.values['time_zone']).toBe('America/Los_Angeles');
  });
  it('updates session sections without requiring an unrelated name and allows free registration', () => {
    const component = setup();
    component.openEditor('session_outline', 0);
    component.editor!.values['activity'] = 'Practice drawing';
    component.saveEditor();
    expect(component.rows('session_outline')[0]['activity']).toBe('Practice drawing');
    component.openEditor('ticket_levels');
    component.editor!.values['name'] = 'Free registration';
    component.saveEditor();
    expect(component.rows('ticket_levels')[0]['price']).toBe(0);
    const emit = vi.spyOn(component.action, 'emit');
    component.submit({ action_type: 'generate_workshop_draft' });
    expect(emit).toHaveBeenCalledWith(
      expect.objectContaining({
        payload: expect.objectContaining({
          'channel-data-updates': expect.objectContaining({
            session_outline: [{ section: 'Introduction', activity: 'Practice drawing' }],
          }),
        }),
      }),
    );
  });
});

describe('Journey popup selection', () => {
  for (const channel of ['raffle', 'auction']) {
    it(`${channel} opens details and inventory in popup mode`, () => {
      const component = new RaffleAuctionJourneyComponent();
      component.type = `${channel}_recommendation`;
      component.values = { name: 'Community' };
      expect(component.usesPopupEditor).toBe(true);
      component.openEditor();
      expect(component.editorHeading).toBe(`Edit ${component.title} Details`);
      component.cancelEditor();
      component.openEditor(component.inventoryKey);
      expect(component.editorHeading).toBe(
        channel === 'raffle' ? 'Add Raffle Prize' : 'Add Auction Item',
      );
      component.cancelEditor();
      expect(component.rows(component.inventoryKey)).toHaveLength(0);
    });
  }
  it('opens Class in a popup', () => {
    const component = new RaffleAuctionJourneyComponent();
    component.type = 'workshop_recommendation';
    expect(component.usesPopupEditor).toBe(true);
  });
});

describe('Generated draft review', () => {
  for (const channel of ['raffle', 'auction']) {
    it(`${channel} displays generated draft values and refreshes review with edited inventory`, () => {
      const component = new RaffleAuctionJourneyComponent();
      component.type = `${channel}_draft_review`;
      component.data = {
        journey_instance_id: 'journey',
        conversation_id: 'chat',
        result: { recommended_values: { name: 'Old recommendation', goal_amount: 10 } },
        draft: {
          [`${channel}_name`]: 'Generated draft',
          goal_amount: 200,
          raffle_prizes: [{ name: 'Basket', prize_value: 50, quantity: 1 }],
          items: [{ item_name: 'Dinner', estimated_value: 80, quantity: 1, bid_increment: 5 }],
        },
      };
      component.ngOnChanges({ data: true });
      expect(component.values['name']).toBe('Generated draft');
      expect(component.values['goal_amount']).toBe(200);
      const key = component.inventoryKey;
      expect(component.rows(key)[0]['name']).toBe(channel === 'raffle' ? 'Basket' : 'Dinner');
      component.values['name'] = 'Edited draft';
      const emit = vi.spyOn(component.action, 'emit');
      component.submit({ action_type: `modify_${channel}_recommendation` });
      expect(emit).toHaveBeenCalledWith(
        expect.objectContaining({
          action_type: `edit_${channel}_draft`,
          payload: expect.objectContaining({
            'channel-data-updates': expect.objectContaining({ name: 'Edited draft' }),
          }),
        }),
      );
      component.submit({ action_type: `approve_${channel}_draft` });
      expect(emit).toHaveBeenCalledOnce();
    });
  }
});

 describe('Shared draft popup persistence', () => {
  for (const channel of ['raffle', 'auction', 'workshop']) {
    it(`${channel}: popup Update refreshes the saved review without a separate Update Changes button`, () => {
      const component = new RaffleAuctionJourneyComponent();
      component.type = `${channel}_draft_review`;
      component.data = { parameters: { name: 'Original', goal_amount: 100 },
        actions: [{ action_type: `modify_${channel}_recommendation`, label: 'Update Changes' },
          { action_type: `approve_${channel}_draft`, label: 'Save Draft' }] };
      component.ngOnChanges({ data: true });
      const emit = vi.spyOn(component.action, 'emit');
      expect(component.visibleActions.map(action => action['label'])).toEqual(channel === 'workshop' ? ['Save Draft'] : [`Publish ${channel === 'raffle' ? 'Raffle' : 'Auction'}`, 'Undo Changes']);
      component.openEditor();
      component.editor!.values['name'] = 'Edited';
      component.saveEditor();
      expect(emit).toHaveBeenCalledOnce();
      expect(emit.mock.calls[0]![0]!['payload']['channel-data-updates'].name).toBe('Edited');
      expect(emit.mock.calls[0]![0]!['action_type']).toBe(channel === 'workshop'
        ? 'modify_workshop_recommendation' : `edit_${channel}_draft`);
    });
  }
});

describe('Raffle publish review actions', () => {
  it('sends publish and undo through the journey handler and blocks unpublished edits', () => {
    const component = new RaffleAuctionJourneyComponent();
    component.type = 'raffle_draft_review';
    component.data = { journey_instance_id: 'raffle', result: { recommended_values: { name: 'Raffle' }, actions: [
      { action_type: 'publish_raffle', label: 'Publish Raffle' },
      { action_type: 'undo_raffle_draft', label: 'Undo Changes' }
    ] } };
    component.ngOnChanges({ data: true });
    const emit = vi.spyOn(component.action, 'emit');
    component.submit(component.visibleActions[0]);
    expect(emit).toHaveBeenCalledWith(expect.objectContaining({ action_type: 'publish_raffle' }));
    component.submit(component.visibleActions[1]);
    expect(emit).toHaveBeenCalledWith(expect.objectContaining({ action_type: 'undo_raffle_draft' }));
    emit.mockClear();
    component.values['name'] = 'Unsaved edit';
    component.submit(component.visibleActions[0]);
    expect(emit).not.toHaveBeenCalled();
  });
});

describe('Restored raffle review controls', () => {
  it('shows Publish and disabled Undo on legacy cards without inventing a server action', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'raffle_draft_review';
    card.data = { actions: [{ action_type: 'approve_raffle_draft', label: 'Save Raffle Draft' }] };
    card.ngOnChanges({ data: true });
    expect(card.visibleActions[0]['label']).toBe('Publish Raffle');
    expect(card.visibleActions[0]['action_type']).toBe('approve_raffle_draft');
    expect(card.visibleActions[1]['label']).toBe('Undo Changes');
    const emit = vi.spyOn(card.action, 'emit');
    card.submit(card.visibleActions[1]);
    expect(emit).not.toHaveBeenCalled();
  });
});

it('shows auction admission tickets and edits free admission without raffle bundle quantities', () => {
  const card = new RaffleAuctionJourneyComponent(); card.type = 'auction_recommendation';
  card.data = { result: { recommended_values: { name: 'Dinner Auction', items: [], ticket_types: [{ name: 'Dinner and Auction', description: 'Dinner then auction', price: 75 }] } } };
  card.ngOnChanges({ data: true });
  expect(card.collections).toContain('ticket_types');
  card.openEditor('ticket_types', 0); card.editor!.values['price'] = 0; card.saveEditor();
  expect(card.editor).toBeNull(); expect(card.rows('ticket_types')[0]['price']).toBe(0);
  const emit = vi.spyOn(card.action, 'emit'); card.submit({ action_type: 'generate_auction_draft' });
  expect(emit).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({ 'channel-data-updates': expect.objectContaining({ ticket_types: [expect.objectContaining({ price: 0 })] }) }) }));
});

for (const channel of ['raffle', 'auction']) {
  it(`${channel}: defaults admission to free and saves a paid Dinner without changing raffle entries`, () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = `${channel}_recommendation`;
    card.data = { result: { recommended_values: { name: 'Fundraiser', ticket_levels: [{ name: 'Saver', quantity: 5, price: 20 }] } } };
    card.ngOnChanges({ data: true });
    expect(card.rows('ticket_types')[0]).toEqual(expect.objectContaining({ name: 'General Admission', price: 50 }));
    card.openEditor('ticket_types', 0);
    card.selectAdmissionTicketType('Dinner');
    card.editor!.values['price'] = 75;
    card.saveEditor();
    expect(card.rows('ticket_types')[0]).toEqual(expect.objectContaining({ name: 'Dinner', label: 'Dinner', price: 75 }));
    expect(card.rows('ticket_levels')[0]).toEqual(expect.objectContaining({ name: 'Saver', quantity: 5, price: 20 }));
    if (channel === 'raffle') expect(card.rows('ticket_levels')[0]['bundle_id']).toEqual(expect.any(String));
    card.openEditor('ticket_types', 0);
    card.selectAdmissionTicketType('Other');
    card.editor!.values['name'] = 'Breakfast';
    card.cancelEditor();
    expect(card.rows('ticket_types')[0]['name']).toBe('Dinner');
  });
}

describe('Raffle missing bundle recovery', () => {
  it('recovers the empty saved card and submits real bundle definitions with Create Draft', () => {
    const component = new RaffleAuctionJourneyComponent();
    component.type = 'raffle_recommendation';
    component.data = { journey_instance_id: 'saved-raffle', parameters: { ticket_levels: [] },
      result: { recommended_values: { name: 'Energy Advancement Raffle', ticket_levels: [] } } };
    component.ngOnChanges({data: true});
    expect(component.rows('ticket_levels').map(row => [row['quantity'], row['price']])).toEqual([[1,5],[5,20],[20,75]]);
    expect(component.rows('ticket_types')[0]['price']).toBe(50);
    const emit = vi.spyOn(component.action, 'emit');
    component.submit({action_type:'generate_raffle_draft'});
    expect(emit).toHaveBeenCalledWith(expect.objectContaining({payload: expect.objectContaining({
      'channel-data-updates': expect.objectContaining({ticket_levels: component.rows('ticket_levels')})
    })}));
  });
  it('keeps custom bundles and intentional removal', () => {
    const component = new RaffleAuctionJourneyComponent();
    component.type = 'raffle_recommendation';
    component.data = {recommended_values: {ticket_levels: [{name:'Custom', quantity:7, price:30}]}};
    component.ngOnChanges({data:true});
    expect(component.rows('ticket_levels')).toEqual([expect.objectContaining({name:'Custom', quantity:7, price:30, bundle_id: expect.any(String)})]);
    component.remove('ticket_levels',0);
    component.data = {recommended_values: component.values};
    component.ngOnChanges({data:true});
    expect(component.rows('ticket_levels')).toEqual([]);
  });
});
describe('Raffle suggested bundle pricing', () => {
  it('updates suggested prices, preserves manual overrides and submits them', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'raffle_recommendation';
    card.data = {recommended_values:{name:'Raffle'}};
    card.ngOnChanges({data:true});
    card.openEditor('ticket_levels', 0);
    card.editor!.values['price'] = 10;
    card.saveEditor();
    expect(card.rows('ticket_levels').map(r => r['price'])).toEqual([10,40,150]);
    card.openEditor('ticket_levels', 1);
    card.editor!.values['price'] = 60;
    card.saveEditor();
    card.openEditor('ticket_levels', 0);
    card.editor!.values['price'] = 15;
    card.saveEditor();
    expect(card.rows('ticket_levels').map(r => r['price'])).toEqual([15,60,225]);
    card.data = {recommended_values: JSON.parse(JSON.stringify(card.values))};
    card.ngOnChanges({data:true});
    card.openEditor('ticket_levels', 0);
    card.editor!.values['price'] = 20;
    card.saveEditor();
    expect(card.rows('ticket_levels').map(r => r['price'])).toEqual([20,60,300]);
    const emit = vi.spyOn(card.action,'emit');
    card.submit({action_type:'generate_raffle_draft'});
    expect(emit.mock.calls[0][0]!['payload']['channel-data-updates'].ticket_levels[1].price_manually_edited).toBe(true);
  });
  it('does not change custom bundle pricing or apply canceled edits', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'raffle_recommendation';
    card.data = {recommended_values:{name:'Raffle',ticket_levels:[
      {name:'Single Ticket',quantity:1,price:5},{name:'Saver Pack',quantity:5,price:18}]}};
    card.ngOnChanges({data:true});
    card.openEditor('ticket_levels',0);
    card.editor!.values['price']=10;
    card.cancelEditor();
    expect(card.rows('ticket_levels')[0]['price']).toBe(5);
    card.openEditor('ticket_levels',0);
    card.editor!.values['price']=10;
    card.saveEditor();
    expect(card.rows('ticket_levels')[1]['price']).toBe(18);
  });
});
describe('Class asynchronous recommendation images', () => {
  it('retains an open editor and unsaved edits when the image arrives', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'workshop_recommendation';
    card.data = { result: { recommendation_id: 'r1', image_status: 'pending', recommended_values: { name: 'Original', is_recurring: false } } };
    card.ngOnChanges({ data: true });
    card.openEditor();
    card.editor!.values['name'] = 'My edited class';
    card.data = { result: { ...card.data['result'], image_status: 'generated', image_url: 'https://example.test/class.png' } };
    card.ngOnChanges({ data: true });
    expect(card.editor!.values['name']).toBe('My edited class');
    expect(card.classImage).toBe('https://example.test/class.png');
    expect(card.classImagePending).toBe(false);
  });
  for (const status of ['pending', 'processing', 'failed']) {
    it(`allows draft creation with an image ${status}`, () => {
      const card = new RaffleAuctionJourneyComponent();
      card.type = 'workshop_recommendation';
      card.data = { result: { image_status: status, recommended_values: { name: 'Class', is_recurring: false } } };
      card.ngOnChanges({ data: true });
      const emit = vi.spyOn(card.action, 'emit');
      card.submit({ action_type: 'generate_workshop_draft' });
      expect(emit).toHaveBeenCalledOnce();
    });
  }
  it('uses the backend plain-language schedule without showing the raw rule', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'workshop_recommendation';
    card.values = { is_recurring: true, recurrence_rule: 'FREQ=WEEKLY;BYDAY=SA;COUNT=6', schedule_summary: 'Every week on Saturday · 6 sessions' };
    expect(card.classSchedule).toBe('Every week on Saturday · 6 sessions');
  });
});


describe('Class recommendation image fallback', () => {
  it('uses an available recommended image directly', () => {
    const card = new RaffleAuctionJourneyComponent();
    expect(card.classImage).toBe(card.defaultClassImage);
    card.data = { result: { image_url: 'https://example.com/class.png', image_status: 'pending' } };
    expect(card.classImage).toBe('https://example.com/class.png');
  });
  it('falls back after failure and accepts a later replacement', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.data = { result: { image_url: 'https://example.com/broken.png' } };
    card.classImageLoadFailed('https://example.com/broken.png');
    expect(card.classImage).toBe(card.defaultClassImage);
    expect(card.recommendedClassImage).toBe('');
    card.data = { result: { image_url: 'https://example.com/new.png' } };
    expect(card.classImage).toBe('https://example.com/new.png');
  });
});


it('prefers a nested recommendation image over a top-level default', () => {
  const card = new RaffleAuctionJourneyComponent();
  card.data = { result: { image_url: card.defaultClassImage, recommended_values: { image_url: 'https://example.com/yoga.png' } } };
  expect(card.classImage).toBe('https://example.com/yoga.png');
});

describe('Class sponsorship exclusion', () => {
  for (const stage of ['recommendation', 'draft_review']) {
    it(`excludes legacy sponsorships from Class ${stage}`, () => {
      const card = new RaffleAuctionJourneyComponent();
      card.type = `workshop_${stage}`;
      card.data = { result: { recommended_values: { name: 'Yoga', sponsorships: [{ name: 'Sponsor', price: 100 }] } } };
      card.ngOnChanges({ data: true });
      expect(card.collections).not.toContain('sponsorships');
      expect(card.values['sponsorships']).toBeUndefined();
    });
  }
});

describe('Class publication validation', () => {
  it('explains a missing venue without submitting publication', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'workshop_draft_review';
    card.data = { result: { recommended_values: { name: 'Yoga', format: 'in_person', location: '' } } };
    card.ngOnChanges({ data: true });
    const emit = vi.spyOn(card.action, 'emit');
    card.submit({ action_type: 'publish_workshop' });
    expect(card.error).toContain('Enter a location in Class Details');
    expect(emit).not.toHaveBeenCalled();
  });
});

describe('Journey validation feedback', () => {
  it('sends actionable errors to the composer status bar', () => {
    const card = new RaffleAuctionJourneyComponent();
    const emit = vi.spyOn(card.validationError, 'emit');
    card.error = 'Enter a location in Class Details.';
    expect(emit).toHaveBeenCalledWith('Enter a location in Class Details.');
    card.error = '';
    expect(emit).toHaveBeenCalledTimes(1);
  });
});

describe('Guided page isolation', () => {
  it('keeps Assistant actions by default and hides them only for guided pages', () => {
    const card = new RaffleAuctionJourneyComponent();
    card.type = 'raffle_recommendation';
    card.data = { actions: [{ action_type: 'generate_raffle_draft', label: 'Create Draft' }] };
    expect(card.visibleActions).toHaveLength(1);
    card.guided = true;
    expect(card.visibleActions).toEqual([]);
    card.guided = false;
    expect(card.visibleActions).toHaveLength(1);
  });
});


describe('Additional shared collection actions', () => {
  for (const channel of ['raffle', 'auction', 'workshop']) {
    const keys = channel === 'workshop' ? ['session_outline'] : ['ticket_types', 'sponsorships', ...(channel === 'raffle' ? ['ticket_levels'] : [])];
    for (const key of keys) {
      it(`${channel} stages and commits ${key} with Undo support`, () => {
        const card = new RaffleAuctionJourneyComponent();
        card.type = `${channel}_recommendation`;
        card.data = { recommended_values: { name: 'Community', [key]: [] } };
        card.ngOnChanges({ data: true });
        const original = structuredClone(card.rows(key));
        card.openEditor(key);
        expect(card.rows(key)).toEqual(original);
        card.cancelEditor();
        expect(card.rows(key)).toEqual(original);
        card.openEditor(key);
        Object.assign(card.editor!.values, { name: 'New', section: 'Welcome', activity: 'Introductions', price: 25, quantity: 1 });
        card.saveEditor();
        expect(card.rows(key)).toHaveLength(original.length + 1);
        card.undo();
        expect(card.rows(key)).toEqual(original);
      });
    }
  }
});


describe('Publication image rule for raffle, auction and class', () => {
  for (const channel of ['raffle', 'auction', 'workshop']) {
    it(`${channel} guards both publish actions while leaving draft creation available`, () => {
      const card = new RaffleAuctionJourneyComponent();
      card.type = `${channel}_recommendation`;
      card.data = { result: { image_status: 'pending', recommendation_id: 'rec' } };
      expect(card.imageBlocksAction({ action_type: `generate_${channel}_draft` })).toBe(false);
      const emit = vi.spyOn(card.action, 'emit');
      card.submit({ action_type: `publish_${channel}` });
      expect(emit).not.toHaveBeenCalled();
      card.publicationImageReady = true;
      expect(card.imageBlocksAction({ action_type: `publish_${channel}` })).toBe(false);
      card.publicationImageReady = false;
      card.data['result']['image_status'] = 'failed';
      expect(card.imageBlocksAction({ action_type: `approve_${channel}_draft` })).toBe(false);
    });
  }
});

describe('Raffle bundle sponsorship flow across AI modes', () => {
  for (const guided of [true, false]) {
    function card() {
      const page = new RaffleAuctionJourneyComponent();
      page.type = 'raffle_recommendation'; page.guided = guided;
      page.data = { result: { recommended_values: { name: 'QA raffle', drawing_level: 'event',
        ticket_levels: [{ bundle_id: 'five', name: 'Five', quantity: 5, price: 20.25 }],
        prizes: [{ prize_id: 'prize', name: 'Basket', quantity: 1 }],
        sponsorships: [{ name: 'Gold', price: 100, quantity: 10, benefits: [] }] } } };
      page.ngOnChanges({ data: true }); return page;
    }
    it('saves and submits structured allocations, guided=' + guided, () => {
      const page = card(); page.openEditor('sponsorships', 0); page.addRaffleAllocation();
      Object.assign(page.allocations(page.editor!.values)[0], { bundle_id: 'five', bundle_quantity: 2 });
      page.saveEditor(); expect(page.editor).toBeNull(); expect(page.rafflePlanError()).toBe('');
      expect(page.raffleAllocationText(page.allocations(page.rows('sponsorships')[0])[0])).toContain('10 entries');
      const emit = vi.spyOn(page.action, 'emit'); page.submit({ action_type: 'generate_raffle_draft' });
      expect(emit).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({
        'channel-data-updates': expect.objectContaining({ sponsorships: [expect.objectContaining({
          included_raffle_bundles: [expect.objectContaining({ bundle_id: 'five', bundle_quantity: 2, prize_id: '' })] })] }) }) }));
    });
    it('discards cancelled allocations and rejects fractional entries/cents, guided=' + guided, () => {
      const page = card(); page.openEditor('sponsorships', 0); page.addRaffleAllocation(); page.cancelEditor();
      expect(page.allocations(page.rows('sponsorships')[0])).toEqual([]);
      page.openEditor('ticket_levels', 0); page.editor!.values['price'] = 1.001; page.saveEditor();
      expect(page.editor).not.toBeNull(); expect(page.error).toContain('decimal');
      page.editor!.values['price'] = 20.25; page.editor!.values['quantity'] = 1.5; page.saveEditor();
      expect(page.editor).not.toBeNull();
    });
    it('requires a valid prize only for prize-level allocations, guided=' + guided, () => {
      const page = card(); page.values['drawing_level'] = 'prize'; page.openEditor('sponsorships', 0); page.addRaffleAllocation();
      Object.assign(page.allocations(page.editor!.values)[0], { bundle_id: 'five', bundle_quantity: 1 });
      page.saveEditor(); expect(page.error).toContain('allocations');
      page.allocations(page.editor!.values)[0]['prize_id'] = 'prize'; page.saveEditor(); expect(page.editor).toBeNull();
      page.values['ticket_levels'] = []; expect(page.rafflePlanError()).toContain('allocations');
    });
  }
});
